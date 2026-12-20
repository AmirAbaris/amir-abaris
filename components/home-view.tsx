import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";

import { ContributionGrid } from "@/components/contribution-grid";
import { BrandMark } from "@/components/brand-mark";
import { EducationSection } from "@/components/education-section";
import { ExperienceSection } from "@/components/experience-section";
import { DesignNotesSection } from "@/components/design-notes-section";
import { LawsOfUxSection } from "@/components/laws-of-ux-section";
import { ProjectsSection } from "@/components/projects-section";
import { SkillsSection } from "@/components/skills-section";
import { SocialLinks } from "@/components/social-links";
import { profile } from "@/lib/profile-data";

export function HomeView() {
  return (
    <main id="main" className="portfolio-shell">
      <header id="top" className="portfolio-header">
        <div>
          <h1 className="font-pixel text-balance text-[18px] font-medium tracking-[0.02em] text-foreground">
            {profile.name}
          </h1>
          <p className="mt-1 font-mono text-[13px] text-muted-foreground">{profile.noun}</p>
        </div>

        <SocialLinks />
      </header>

      <div className="mt-8 flex flex-col gap-3 text-pretty text-[16px] leading-[1.48] tracking-[-0.012em] text-foreground sm:mt-9">
        <p>
          Hey, I&apos;m Amir. {profile.summary}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Link href="/chat" className="portfolio-button portfolio-button-ai">
          <span>Ask my AI</span>
          <ArrowRightIcon aria-hidden="true" className="portfolio-ai-arrow size-3.5" />
        </Link>
        <Link href={`mailto:${profile.email}`} className="portfolio-button portfolio-button-secondary">
          Get in touch
        </Link>
      </div>

      <div className="mt-12 flex flex-col gap-11 sm:mt-13 sm:gap-12">
        <ContributionGrid />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <DesignNotesSection />
        <LawsOfUxSection />
        <EducationSection />
      </div>

      <footer id="contact" className="portfolio-footer">
        <div>
          <h2 className="font-pixel text-[15px] font-medium text-foreground">Let&apos;s talk</h2>
          <p className="mt-1 text-pretty text-sm text-muted-foreground">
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
