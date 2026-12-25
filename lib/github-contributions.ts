import { projects } from "@/lib/site-data";

export type ContributionDay = {
  date: string;
  level: number;
  count: number;
  label: string;
};

export type ContributionActivity = {
  total: number;
  maxCount: number;
  days: ContributionDay[];
};

export type GithubRecentRepo = {
  name: string;
  fullName: string;
  url: string;
  language: string | null;
};

export type GithubHoverData = {
  total: number | null;
  recentDays: ContributionDay[];
  repos: GithubRecentRepo[];
  isLive: boolean;
};

const MINI_HEATMAP_WEEKS = 20;
const MINI_HEATMAP_MAX_DAYS = MINI_HEATMAP_WEEKS * 7;

type GithubRepoApiItem = {
  name?: unknown;
  full_name?: unknown;
  html_url?: unknown;
  language?: unknown;
  fork?: unknown;
};

function getFallbackRepos(limit: number): GithubRecentRepo[] {
  return projects.slice(0, limit).map((project) => {
    const match = project.repoUrl.match(/github\.com\/([^/]+\/([^/]+))/);
    const fullName = match
      ? match[1]
      : `AmirAbaris/${project.title.toLowerCase().replace(/\s+/g, "-")}`;
    const name = match ? match[2] : project.title;
    const language = project.stack.includes("TypeScript")
      ? "TypeScript"
      : (project.stack[0] ?? null);

    return {
      name,
      fullName,
      url: project.repoUrl,
      language,
    };
  });
}

function parseGithubRepo(item: unknown): (GithubRecentRepo & { fork: boolean }) | null {
  if (!item || typeof item !== "object") return null;
  const record = item as GithubRepoApiItem;
  if (
    typeof record.name !== "string" ||
    typeof record.full_name !== "string" ||
    typeof record.html_url !== "string"
  ) {
    return null;
  }

  return {
    name: record.name,
    fullName: record.full_name,
    url: record.html_url,
    language: typeof record.language === "string" ? record.language : null,
    fork: Boolean(record.fork),
  };
}

function sliceRecentWeeks(days: ContributionDay[]): ContributionDay[] {
  if (days.length === 0) return [];
  const window = days.slice(-(MINI_HEATMAP_MAX_DAYS + 6));
  const firstSundayIndex = window.findIndex(
    (day) => new Date(`${day.date}T00:00:00Z`).getUTCDay() === 0,
  );
  const aligned = firstSundayIndex > 0 ? window.slice(firstSundayIndex) : window;
  return aligned.slice(0, MINI_HEATMAP_MAX_DAYS);
}

export async function getGithubRecentRepos(limit = 2): Promise<GithubRecentRepo[]> {
  try {
    const response = await fetch(
      "https://api.github.com/users/AmirAbaris/repos?sort=pushed&per_page=6&type=owner",
      {
        headers: {
          "User-Agent": "AmirAbaris-Portfolio",
          Accept: "application/vnd.github+json",
        },
        next: { revalidate: 86_400 },
        signal: AbortSignal.timeout(5_000),
      },
    );

    if (!response.ok) return getFallbackRepos(limit);

    const payload: unknown = await response.json();
    if (!Array.isArray(payload)) return getFallbackRepos(limit);

    const parsed = payload
      .map(parseGithubRepo)
      .filter((repo): repo is GithubRecentRepo & { fork: boolean } => repo !== null);

    if (parsed.length === 0) return getFallbackRepos(limit);

    const nonForks = parsed.filter((repo) => !repo.fork);
    const forks = parsed.filter((repo) => repo.fork);
    const ordered = [...nonForks, ...forks].slice(0, limit);

    return ordered.map(({ name, fullName, url, language }) => ({
      name,
      fullName,
      url,
      language,
    }));
  } catch {
    return getFallbackRepos(limit);
  }
}

export function buildGithubHoverData(
  activity: ContributionActivity | null,
  repos: GithubRecentRepo[],
): GithubHoverData {
  return {
    total: activity ? activity.total : null,
    recentDays: activity ? sliceRecentWeeks(activity.days) : [],
    repos,
    isLive: Boolean(activity),
  };
}

/** GitHub's public profile calendar, refreshed once a day. No token is needed. */
export async function getGithubContributions(): Promise<ContributionActivity | null> {
  try {
    const response = await fetch(
      "https://github.com/users/AmirAbaris/contributions",
      {
        headers: { "User-Agent": "AmirAbaris-Portfolio" },
        next: { revalidate: 86_400 },
        signal: AbortSignal.timeout(7_000),
      },
    );

    if (!response.ok) return null;

    const html = await response.text();
    const totalMatch = html.match(
      /<h2[^>]*id="js-contribution-activity-description"[^>]*>\s*([\d,]+)/,
    );

    const tooltipMap = new Map<string, { count: number; label: string }>();
    for (const match of html.matchAll(
      /<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]+)<\/tool-tip>/g,
    )) {
      const id = match[1];
      const raw = match[2].trim();
      const countMatch = raw.match(/^(\d+)\s+contribution/);
      const count = countMatch ? Number.parseInt(countMatch[1], 10) : 0;
      tooltipMap.set(id, { count, label: raw });
    }

    const days: ContributionDay[] = [];
    let maxCount = 0;

    for (const [cell] of html.matchAll(/<td\b[^>]*ContributionCalendar-day[^>]*>/g)) {
      const id = cell.match(/\bid="([^"]+)"/)?.[1];
      const date = cell.match(/\bdata-date="(\d{4}-\d{2}-\d{2})"/)?.[1];
      const level = cell.match(/\bdata-level="([0-4])"/)?.[1];

      if (date && level) {
        const tooltip = id ? tooltipMap.get(id) : undefined;
        const count = tooltip?.count ?? (Number(level) > 0 ? Number(level) : 0);
        const label = tooltip?.label ?? `${count} contributions on ${date}`;
        if (count > maxCount) maxCount = count;

        days.push({
          date,
          level: Number(level),
          count,
          label,
        });
      }
    }

    if (!totalMatch || days.length < 300) return null;

    return {
      total: Number(totalMatch[1].replaceAll(",", "")),
      maxCount,
      days: days.sort((a, b) => a.date.localeCompare(b.date)),
    };
  } catch {
    return null;
  }
}
