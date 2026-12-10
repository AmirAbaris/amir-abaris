import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";

import { ContributionGridInteractive } from "@/components/contribution-grid-interactive";
import { getGithubContributions } from "@/lib/github-contributions";
import { profile } from "@/lib/profile-data";

export async function ContributionGrid() {
  const activity = await getGithubContributions();

  return (
    <section id="activity" aria-labelledby="activity-heading">
      <div className="pixel-section-heading">
        <h2 id="activity-heading">GitHub Activity</h2>
        <span className="pixel-section-line" aria-hidden="true" />
        <Link
          href={profile.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="pixel-btn pixel-btn-secondary h-7 px-2.5 text-[11px]"
        >
          Profile
          <ArrowUpRightIcon aria-hidden="true" className="size-3" />
        </Link>
      </div>

      <div className="pixel-panel p-4 sm:p-6">
        {activity ? (
          <ContributionGridInteractive activity={activity} />
        ) : (
          <p className="font-mono text-xs leading-6 text-muted-foreground">
            Contribution history is available on{" "}
            <Link
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-foreground underline decoration-dashed underline-offset-4 hover:text-signal"
            >
              GitHub
            </Link>
            .
          </p>
        )}
      </div>
    </section>
  );
}
