"use client";

import Link from "next/link";
import { ArrowUpRightIcon, FileTextIcon } from "lucide-react";

import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { TooltipProvider } from "@/components/ui/tooltip";
import { profile } from "@/lib/profile-data";

export function SocialLinks() {
  return (
    <nav aria-label="Utility links" className="flex items-center gap-1.5 sm:gap-2">
      <TooltipProvider delayDuration={200}>
        <Button variant="outline" size="xs" asChild className="portfolio-resume-chip">
          <Link
            href={profile.links.resume}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FileTextIcon aria-hidden="true" data-icon="inline-start" strokeWidth={1.8} />
            <span>Resume</span>
            <ArrowUpRightIcon
              aria-hidden="true"
              data-icon="inline-end"
              className="portfolio-resume-chip-arrow"
            />
          </Link>
        </Button>

        <ThemeToggle />
      </TooltipProvider>
    </nav>
  );
}
