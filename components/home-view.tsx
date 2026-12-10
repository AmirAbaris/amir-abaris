import Link from "next/link";
import { ArrowUpRightIcon, MessageCircleIcon } from "lucide-react";

import { BrandMark } from "@/components/brand-mark";
import { ContributionGrid } from "@/components/contribution-grid";
import { EducationSection } from "@/components/education-section";
import { ExperienceSection } from "@/components/experience-section";
import { PixelTopbar } from "@/components/pixel-topbar";
import { ProjectsSection } from "@/components/projects-section";
import { SkillsSection } from "@/components/skills-section";
import { SocialLinks } from "@/components/social-links";
import { profile } from "@/lib/profile-data";

const coreStack = profile.stackLine.split(" · ");

export function HomeView() {
  return (
    <>
      <PixelTopbar mode="home" />
      <main
        id="main"
        className="mx-auto max-w-[1080px] px-4 pt-8 pb-16 sm:px-6 sm:pt-12 sm:pb-24"
      >
        <header
          id="top"
          className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(280px,0.85fr)]"
        >
          <div className="pixel-panel flex flex-col justify-between gap-6 p-6 sm:p-8">
            <div>
              {profile.availability.open ? (
                <div className="inline-flex items-center gap-2 font-pixel text-[11px] uppercase tracking-[0.1em] text-signal">
                  <span
                    className="size-1.5 shrink-0 animate-pulse bg-signal"
                    aria-hidden="true"
                  />
                  <span>AVAILABLE FOR ROLES</span>
                </div>
              ) : null}

              <h1 className="font-pixel mt-3 text-3xl leading-[1.05] tracking-[0.02em] text-foreground sm:text-5xl">
                {profile.name}
              </h1>

              <p className="font-pixel mt-3 text-sm uppercase tracking-[0.05em] text-muted-foreground sm:text-base">
                {profile.noun} {"//"} {profile.location}
              </p>

              <p className="mt-5 max-w-[60ch] text-[15px] leading-[1.65] text-foreground/90">
                Hey, I&apos;m Amir. {profile.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link href={`mailto:${profile.email}`} className="pixel-btn pixel-btn-primary">
                <span>Get in touch</span>
                <ArrowUpRightIcon aria-hidden="true" className="size-3.5" />
              </Link>
              <Link href="/chat" className="pixel-btn pixel-btn-signal">
                <MessageCircleIcon aria-hidden="true" className="size-3.5" />
                <span>Chat with AI clone</span>
              </Link>
            </div>
          </div>

          <aside
            aria-label="System profile"
            className="pixel-panel pixel-dither flex flex-col justify-between gap-5 p-6"
          >
            <div className="flex items-center justify-between border-b-2 border-dashed border-border pb-3 font-pixel text-xs uppercase tracking-[0.08em] text-muted-foreground">
              <span>SYSTEM PROFILE</span>
              <span className="text-foreground">v3.0</span>
            </div>

            <dl className="space-y-3 font-mono text-xs">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="font-pixel text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                  ROLE
                </dt>
                <dd className="text-right text-foreground">{profile.noun}</dd>
              </div>

              <div className="flex items-baseline justify-between gap-4">
                <dt className="font-pixel text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                  BASE
                </dt>
                <dd className="text-right text-foreground">{profile.location}</dd>
              </div>

              <div className="flex items-baseline justify-between gap-4">
                <dt className="font-pixel text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                  STATUS
                </dt>
                <dd className="inline-flex items-center gap-1.5 text-right text-foreground">
                  <span className="size-1.5 shrink-0 bg-signal" aria-hidden="true" />
                  <span>Open (Hybrid / Remote)</span>
                </dd>
              </div>

              <div className="pt-1">
                <dt className="mb-2 font-pixel text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                  CORE
                </dt>
                <dd className="flex flex-wrap gap-1.5">
                  {coreStack.map((item) => (
                    <span key={item} className="pixel-chip font-mono text-[11px]">
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>

            <div className="border-t-2 border-dashed border-border pt-4">
              <SocialLinks />
            </div>
          </aside>
        </header>

        <div className="mt-12 flex flex-col gap-12 sm:mt-16 sm:gap-16">
          <ContributionGrid />
          <ProjectsSection />

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            <ExperienceSection />
            <div className="flex flex-col gap-10">
              <SkillsSection />
              <EducationSection />
            </div>
          </div>
        </div>

        <footer
          id="contact"
          className="pixel-panel pixel-dither mt-16 p-6 sm:mt-20 sm:p-8"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-pixel text-xl uppercase tracking-[0.04em] text-foreground sm:text-2xl">
                LET&apos;S BUILD SOMETHING
              </h2>
              <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-muted-foreground">
                {profile.availability.open
                  ? profile.availability.label
                  : "Have a role, project, or interesting problem in mind?"}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link href={`mailto:${profile.email}`} className="pixel-btn pixel-btn-primary">
                <span>{profile.email}</span>
                <ArrowUpRightIcon aria-hidden="true" className="size-3.5" />
              </Link>
              <Link href="/chat" className="pixel-btn pixel-btn-signal">
                <MessageCircleIcon aria-hidden="true" className="size-3.5" />
                <span>AI Clone</span>
              </Link>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-border pt-5">
            <div className="flex items-center gap-2.5">
              <BrandMark className="size-5 shrink-0" />
              <span className="font-pixel text-xs uppercase tracking-[0.08em] text-muted-foreground">
                AMIR MAHDI ZAREI NEJAD
              </span>
            </div>
            <span className="font-pixel text-xs text-muted-foreground">
              {new Date().getFullYear()}
            </span>
          </div>
        </footer>
      </main>
    </>
  );
}
