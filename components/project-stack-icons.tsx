import Image from "next/image";

import { skillIcons } from "@/lib/skills-data";

const extraTechIcons: Record<string, string> = {
  "React Native": "reactnative",
  Zustand: "zustand",
  "Vercel AI SDK": "vercel",
  "Vercel Eve": "vercel",
  "Drizzle ORM": "drizzle",
  "TanStack Query": "reactquery",
  Go: "go",
  Nginx: "nginx",
  OpenRouter: "openrouter",
  Swift: "swift",
  SwiftUI: "swiftui",
  SwiftData: "swiftdata",
};

const coloredTechIcons = new Set(["docker"]);

export function ProjectStackIcons({ stack }: { stack: string[] }) {
  const seen = new Set<string>();
  const iconItems: Array<{ label: string; slug: string }> = [];

  for (const tech of stack) {
    const slug = skillIcons[tech] ?? extraTechIcons[tech];
    if (!slug || seen.has(slug)) continue;
    seen.add(slug);
    iconItems.push({ label: tech, slug });
  }

  if (iconItems.length === 0) return null;

  return (
    <div className="portfolio-project-stack-icons" aria-label={`Stack: ${stack.join(", ")}`}>
      {iconItems.map(({ label, slug }) => (
        <span key={slug} className="portfolio-project-tech-icon" title={label}>
          <Image
            src={`/icons/skills/${slug}.svg`}
            alt={label}
            width={14}
            height={14}
            className={coloredTechIcons.has(slug) ? "" : "dark:invert"}
          />
        </span>
      ))}
    </div>
  );
}
