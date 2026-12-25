"use client";

import type { SVGProps } from "react";
import Link from "next/link";
import { FileTextIcon, GithubIcon, LinkedinIcon, MailIcon, YoutubeIcon } from "lucide-react";

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { ThemeToggle } from "@/components/theme-toggle";
import { profile } from "@/lib/profile-data";

function XLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.583-6.63 7.583H.48l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.932Zm-1.29 19.49h2.039L6.482 3.24H4.296l13.315 17.403Z" />
    </svg>
  );
}

const links = [
  { label: "GitHub", href: profile.links.github, icon: GithubIcon },
  { label: "LinkedIn", href: profile.links.linkedin, icon: LinkedinIcon },
  { label: "X", href: profile.links.x, icon: XLogo },
  { label: "YouTube", href: profile.links.youtube, icon: YoutubeIcon },
  { label: "Email", href: `mailto:${profile.email}`, icon: MailIcon },
  { label: "Resume", href: profile.links.resume, icon: FileTextIcon },
] as const;

export function SocialLinks() {
  return (
    <nav aria-label="Social links" className="flex items-center gap-0 sm:gap-2">
      <TooltipProvider delayDuration={200}>
        {links.map(({ label, href, icon: Icon }) => (
          <div key={label} className={label === "Resume" ? "portfolio-resume-link" : undefined}>
            <Tooltip>
              <TooltipTrigger asChild>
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
              </TooltipTrigger>
              <TooltipContent side="bottom" sideOffset={8} className="px-2 py-1 text-type-caption">
                {label}
              </TooltipContent>
            </Tooltip>
            {label === "Resume" ? (
              <span className="portfolio-resume-note" aria-hidden="true">
                <span>My resume</span>
                <svg viewBox="0 0 54 26" fill="none">
                  <path d="M4 11 H39 V22 M35 18 L39 22 L43 18" />
                </svg>
              </span>
            ) : null}
          </div>
        ))}
        <ThemeToggle />
      </TooltipProvider>
    </nav>
  );
}
