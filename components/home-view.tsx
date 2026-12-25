import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";

import { BrandMark } from "@/components/brand-mark";
import { CopyEmailButton } from "@/components/copy-email-button";
import { ContributionGrid } from "@/components/contribution-grid";
import { EducationSection } from "@/components/education-section";
import { ExperienceSection } from "@/components/experience-section";
import { DesignNotesSection } from "@/components/design-notes-section";
import { ProjectsSection } from "@/components/projects-section";
import { SkillsSection } from "@/components/skills-section";
import { SocialLinks } from "@/components/social-links";
import { SocialInlineLinks } from "@/components/social-preview-card";
import {
  buildGithubHoverData,
  getGithubContributions,
  getGithubRecentRepos,
} from "@/lib/github-contributions";
import { profile } from "@/lib/profile-data";

export async function HomeView() {
  const [activity, recentRepos] = await Promise.all([
    getGithubContributions(),
    getGithubRecentRepos(2),
  ]);
  const githubPreview = buildGithubHoverData(activity, recentRepos);

  return (
    <main id="main" className="portfolio-shell">
      <header id="top" className="portfolio-header">
        <div>
          <h1 className="font-pixel text-balance text-type-title leading-[1.2] text-foreground">
            {profile.name}
          </h1>
          <p className="mt-1 font-mono text-type-ui leading-[1.45] text-muted-foreground">{profile.noun}</p>
        </div>

        <SocialLinks githubPreview={githubPreview} />
      </header>

      <div className="mt-8 flex max-w-[65ch] flex-col gap-3 text-pretty text-type-body leading-[1.6] text-foreground sm:mt-9">
        <p>{profile.summary}</p>
        <SocialInlineLinks githubPreview={githubPreview} />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Link href="/chat" className="portfolio-button portfolio-button-ai">
          <span>Ask my AI</span>
          <ArrowRightIcon aria-hidden="true" className="portfolio-ai-arrow size-3.5" />
        </Link>
        <CopyEmailButton email={profile.email} />
      </div>

      <div className="mt-12 flex flex-col gap-11 sm:mt-13 sm:gap-12">
        <ContributionGrid activity={activity} />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <DesignNotesSection />
        <EducationSection />
      </div>

      <footer id="contact" className="portfolio-footer">
        <div>
          <h2 className="font-pixel text-type-heading leading-[1.3] text-foreground">Let’s talk</h2>
          <p className="mt-1 text-pretty text-type-ui leading-[1.5] text-muted-foreground">
            {profile.availability.open
              ? profile.availability.label
              : "Have a role, project, or interesting problem in mind?"}
          </p>
        </div>
        <Link href={`mailto:${profile.email}`} className="portfolio-footer-link">
          {profile.email}
          <ArrowUpRightIcon aria-hidden="true" className="size-3.5" />
        </Link>
      </footer>
      <div className="portfolio-signoff">
        <BrandMark className="portfolio-footer-mark" />
      </div>
    </main>
  );
}
