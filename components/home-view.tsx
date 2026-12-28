import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";

import { BrandMark } from "@/components/brand-mark";
import { CopyEmailButton } from "@/components/copy-email-button";
import { EducationSection } from "@/components/education-section";
import { ExperienceSection } from "@/components/experience-section";
import { DesignNotesSection } from "@/components/design-notes-section";
import { ProjectsSection } from "@/components/projects-section";
import { SectionReveal } from "@/components/section-reveal";
import { SkillsSection } from "@/components/skills-section";
import { SocialLinks } from "@/components/social-links";
import { SocialInlineLinks } from "@/components/social-preview-card";
import { Button } from "@/components/ui/button";
import {
  buildGithubHoverData,
  getGithubContributions,
} from "@/lib/github-contributions";
import { profile } from "@/lib/profile-data";

export async function HomeView() {
  const activity = await getGithubContributions();
  const githubPreview = buildGithubHoverData(activity);

  return (
    <main id="main" className="portfolio-shell">
      <SectionReveal immediate y={8} delay={0}>
        <header id="top" className="portfolio-header">
          <div className="min-w-0">
            <h1 className="font-display text-balance text-type-title font-semibold tracking-[-0.025em] leading-[1.15] text-foreground">
              {profile.name}
            </h1>
            <p className="mt-1.5 font-sans text-[0.9375rem] font-normal tracking-[-0.005em] leading-[1.4] text-muted-foreground">{profile.noun}</p>
          </div>

          <SocialLinks />
        </header>

        <div className="mt-7 flex max-w-[60ch] flex-col gap-3 text-pretty text-type-body leading-[1.6] text-foreground sm:mt-8">
          <p>{profile.summary}</p>
          <SocialInlineLinks githubPreview={githubPreview} />
        </div>
      </SectionReveal>

      <SectionReveal immediate y={6} delay={0.07} className="mt-6 flex flex-wrap items-center gap-3">
        <Button asChild className="portfolio-button portfolio-button-ai">
          <Link href="/chat">
            <span>Ask my AI</span>
            <ArrowRightIcon aria-hidden="true" data-icon="inline-end" className="portfolio-ai-arrow" />
          </Link>
        </Button>
        <CopyEmailButton email={profile.email} />
      </SectionReveal>

      <div className="mt-14 flex flex-col gap-16 sm:mt-16 sm:gap-20">
        <SectionReveal immediate y={10} delay={0.13}>
          <ProjectsSection />
        </SectionReveal>
        <SectionReveal>
          <ExperienceSection />
        </SectionReveal>
        <SectionReveal>
          <DesignNotesSection />
        </SectionReveal>
        <SectionReveal>
          <SkillsSection />
        </SectionReveal>
        <SectionReveal>
          <EducationSection />
        </SectionReveal>
      </div>

      <SectionReveal y={8}>
        <footer id="contact" className="portfolio-footer">
          <div>
            <h2 className="font-heading text-type-heading font-semibold tracking-[-0.015em] leading-[1.25] text-foreground">Let’s talk</h2>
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
      </SectionReveal>
    </main>
  );
}
