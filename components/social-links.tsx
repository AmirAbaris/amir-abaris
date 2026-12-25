"use client";

import Link from "next/link";
import { ArrowUpRightIcon, FileTextIcon, GithubIcon, LinkedinIcon } from "lucide-react";

import { SocialPreviewLink } from "@/components/social-preview-card";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeToggle } from "@/components/theme-toggle";
import type { GithubHoverData } from "@/lib/github-contributions";
import { profile } from "@/lib/profile-data";
import type { SocialPreviewId } from "@/lib/social-preview-data";

const socialLinks = [
  { label: "GitHub", href: profile.links.github, icon: GithubIcon, previewId: "github" as SocialPreviewId },
  { label: "LinkedIn", href: profile.links.linkedin, icon: LinkedinIcon, previewId: "linkedin" as SocialPreviewId },
] as const;

export function SocialLinks({ githubPreview }: { githubPreview?: GithubHoverData }) {
  return (
    <nav aria-label="Social and utility links" className="flex items-center gap-1.5 sm:gap-2">
      <TooltipProvider delayDuration={200}>
        {socialLinks.map(({ label, href, icon: Icon, previewId }) => (
          <SocialPreviewLink
            key={label}
            id={previewId}
            githubPreview={previewId === "github" ? githubPreview : undefined}
            side="bottom"
            align="end"
          >
            <Link
              href={href}
              aria-label={label}
              target="_blank"
              rel="noopener noreferrer"
              className="portfolio-icon-link"
            >
              <Icon aria-hidden="true" className="size-[15px]" strokeWidth={1.8} />
            </Link>
          </SocialPreviewLink>
        ))}

        <span aria-hidden="true" className="portfolio-header-divider" />

        <Link
          href={profile.links.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="portfolio-resume-chip"
        >
          <FileTextIcon aria-hidden="true" className="size-[13px] shrink-0" strokeWidth={1.8} />
          <span>Resume</span>
          <ArrowUpRightIcon aria-hidden="true" className="portfolio-resume-chip-arrow size-3 shrink-0" />
        </Link>

        <ThemeToggle />
      </TooltipProvider>
    </nav>
  );
}
