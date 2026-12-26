"use client";

import Link from "next/link";
import { ArrowUpRightIcon, FileTextIcon } from "lucide-react";

import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeToggle } from "@/components/theme-toggle";
import { profile } from "@/lib/profile-data";

export function SocialLinks() {
  return (
    <nav aria-label="Utility links" className="flex items-center gap-1.5 sm:gap-2">
      <TooltipProvider delayDuration={200}>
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
