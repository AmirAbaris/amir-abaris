import type { SVGProps } from "react";
import Link from "next/link";
import { ArrowUpRightIcon, FileTextIcon, GithubIcon, LinkedinIcon, MailIcon } from "lucide-react";

import { profile } from "@/lib/profile-data";

function XLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.583-6.63 7.583H.48l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.932Zm-1.29 19.49h2.039L6.482 3.24H4.296l13.315 17.403Z" />
    </svg>
  );
}

const socialItems = [
  { label: "GitHub", href: profile.links.github, icon: GithubIcon },
  { label: "LinkedIn", href: profile.links.linkedin, icon: LinkedinIcon },
  { label: "X", href: profile.links.x, icon: XLogo },
  { label: "Email", href: `mailto:${profile.email}`, icon: MailIcon },
] as const;

export function SocialLinks() {
  return (
    <nav aria-label="Social and resume links" className="grid grid-cols-2 gap-2">
      {socialItems.map(({ label, href, icon: Icon }) => {
        const isExternal = href.startsWith("http");
        return (
          <Link
            key={label}
            href={href}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            className="pixel-btn pixel-btn-secondary justify-start px-3 py-2 text-[11px]"
          >
            <Icon aria-hidden="true" className="size-3.5 shrink-0" strokeWidth={1.8} />
            <span>{label}</span>
          </Link>
        );
      })}
      <Link
        href={profile.links.resume}
        target="_blank"
        rel="noopener noreferrer"
        className="pixel-btn pixel-btn-primary col-span-2 justify-between px-3 py-2 text-[11px]"
      >
        <span className="inline-flex items-center gap-2">
          <FileTextIcon aria-hidden="true" className="size-3.5 shrink-0" strokeWidth={1.8} />
          <span>Résumé / CV</span>
        </span>
        <ArrowUpRightIcon aria-hidden="true" className="size-3.5 shrink-0" />
      </Link>
    </nav>
  );
}
