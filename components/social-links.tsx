"use client";

import Link from "next/link";
import { FileTextIcon, GithubIcon, LinkedinIcon, MailIcon, YoutubeIcon } from "lucide-react";

import { SocialPreviewLink, XLogo } from "@/components/social-preview-card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { ThemeToggle } from "@/components/theme-toggle";
import type { GithubHoverData } from "@/lib/github-contributions";
import { profile } from "@/lib/profile-data";
import type { SocialPreviewId } from "@/lib/social-preview-data";

const links = [
  { label: "GitHub", href: profile.links.github, icon: GithubIcon, previewId: "github" as SocialPreviewId },
  { label: "LinkedIn", href: profile.links.linkedin, icon: LinkedinIcon, previewId: "linkedin" as SocialPreviewId },
  { label: "X", href: profile.links.x, icon: XLogo, previewId: "x" as SocialPreviewId },
  { label: "YouTube", href: profile.links.youtube, icon: YoutubeIcon, previewId: null },
  { label: "Email", href: `mailto:${profile.email}`, icon: MailIcon, previewId: null },
  { label: "Resume", href: profile.links.resume, icon: FileTextIcon, previewId: null },
] as const;

export function SocialLinks({ githubPreview }: { githubPreview?: GithubHoverData }) {
  return (
    <nav aria-label="Social links" className="flex items-center gap-0 sm:gap-2">
      <TooltipProvider delayDuration={200}>
        {links.map(({ label, href, icon: Icon, previewId }) => {
          const anchor = (
            <Link
              href={href}
              aria-label={label}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="portfolio-icon-link"
            >
              <Icon aria-hidden="true" className="size-[15px]" strokeWidth={1.8} />
              {label === "Resume" ? <span className="portfolio-resume-mobile-label" aria-hidden="true">Resume</span> : null}
            </Link>
          );

          return (
            <div key={label} className={label === "Resume" ? "portfolio-resume-link" : undefined}>
              {previewId ? (
                <SocialPreviewLink
                  id={previewId}
                  githubPreview={previewId === "github" ? githubPreview : undefined}
                  side="bottom"
                  align="end"
                >
                  {anchor}
                </SocialPreviewLink>
              ) : (
                <Tooltip>
                  <TooltipTrigger asChild>{anchor}</TooltipTrigger>
                  <TooltipContent side="bottom" sideOffset={8} className="px-2 py-1 text-type-caption">
                    {label}
                  </TooltipContent>
                </Tooltip>
              )}
              {label === "Resume" ? (
                <span className="portfolio-resume-note" aria-hidden="true">
                  <span>My resume</span>
                  <svg viewBox="0 0 54 26" fill="none">
                    <path d="M4 11 H39 V22 M35 18 L39 22 L43 18" />
                  </svg>
                </span>
              ) : null}
            </div>
          );
        })}
        <ThemeToggle />
      </TooltipProvider>
    </nav>
  );
}
