"use client";

import { useEffect, type ReactNode, type SVGProps } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon, GithubIcon, LinkedinIcon, YoutubeIcon } from "lucide-react";

import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import type { GithubHoverData } from "@/lib/github-contributions";
import {
  socialPreviewImageUrls,
  socialPreviewProfiles,
  type SocialPreviewId,
} from "@/lib/social-preview-data";

let hasWarmedSocialImages = false;

function warmSocialPreviewImages() {
  if (hasWarmedSocialImages || typeof window === "undefined") return;
  hasWarmedSocialImages = true;
  for (const src of socialPreviewImageUrls) {
    const img = new window.Image();
    img.decoding = "async";
    img.src = src;
  }
}

function SocialCardBanner({ banner }: { banner: StaticImageData }) {
  return (
    <div className="portfolio-social-banner" aria-hidden="true">
      <Image
        src={banner}
        alt=""
        fill
        sizes="292px"
        loading="eager"
        decoding="async"
        unoptimized
        className="object-cover"
      />
    </div>
  );
}

export function XLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.583-6.63 7.583H.48l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.932Zm-1.29 19.49h2.039L6.482 3.24H4.296l13.315 17.403Z" />
    </svg>
  );
}

function LinkedInBrandMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
    </svg>
  );
}

function GitHubBrandMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12Z" />
    </svg>
  );
}

function YouTubeBrandMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
    </svg>
  );
}

function HandDrawnArrow(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 28 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M26 5.5C20.5 2.5 11.5 3.5 4.5 11"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.8 11.8L3.8 11.6L5.1 6.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type SocialAppItem = {
  id: SocialPreviewId;
  align: "start" | "center" | "end";
  Icon: (props: SVGProps<SVGSVGElement>) => ReactNode;
};

const socialAppItems: readonly SocialAppItem[] = [
  { id: "linkedin", align: "start", Icon: LinkedInBrandMark },
  { id: "x", align: "center", Icon: XLogo },
  { id: "github", align: "center", Icon: GitHubBrandMark },
  { id: "youtube", align: "end", Icon: YouTubeBrandMark },
];

function GithubPreviewCard({ githubPreview }: { githubPreview?: GithubHoverData }) {
  const profile = socialPreviewProfiles.github;
  const recentDays = githubPreview?.recentDays ?? [];
  const total = githubPreview?.total ?? null;

  return (
    <div className="portfolio-social-card-inner w-[300px]">
      <div className="portfolio-social-gh-header">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="portfolio-social-gh-avatar">
            <Image
              src={profile.avatar}
              alt={profile.name}
              width={36}
              height={36}
              loading="eager"
              decoding="async"
              unoptimized
              className="size-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="truncate font-pixel text-type-ui leading-[1.2] text-foreground">
              {profile.name}
            </p>
            <p className="truncate font-mono text-[11px] leading-[1.35] text-muted-foreground">
              @{profile.handle} · {profile.bio}
            </p>
          </div>
        </div>

        <Link
          href={profile.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open GitHub profile"
          className="portfolio-social-corner-link shrink-0"
        >
          <GithubIcon aria-hidden="true" className="size-3.5" strokeWidth={1.8} />
          <ArrowUpRightIcon aria-hidden="true" className="size-3 text-muted-foreground" />
        </Link>
      </div>

      <div className="portfolio-social-gh-body">
        {recentDays.length > 0 ? (
          <div className="portfolio-social-mini-graph-wrap" aria-hidden="true">
            <div className="portfolio-social-mini-graph">
              {recentDays.map((day) => (
                <span
                  key={day.date}
                  title={day.label}
                  className={`portfolio-social-mini-cell portfolio-graph-level-${day.level}`}
                />
              ))}
            </div>
          </div>
        ) : (
          <p className="font-mono text-[11px] leading-[1.45] text-muted-foreground">
            Public commits on github.com/{profile.handle}.
          </p>
        )}
      </div>

      <Link
        href={profile.href}
        target="_blank"
        rel="noopener noreferrer"
        className="portfolio-social-footer portfolio-social-footer-link"
      >
        <span className="truncate tabular-nums">
          {total !== null
            ? `${total.toLocaleString("en-US")} contributions / yr`
            : `github.com/${profile.handle}`}
        </span>
        <ArrowUpRightIcon aria-hidden="true" className="size-3 shrink-0 text-muted-foreground" />
      </Link>
    </div>
  );
}

function XPreviewCard() {
  const profile = socialPreviewProfiles.x;

  return (
    <div className="portfolio-social-card-inner w-[292px]">
      <SocialCardBanner banner={profile.banner} />

      <div className="portfolio-social-profile-body">
        <div className="portfolio-social-profile-top">
          <div className="portfolio-social-avatar">
            <Image
              src={profile.avatar}
              alt={profile.name}
              width={56}
              height={56}
              loading="eager"
              decoding="async"
              unoptimized
              className="size-full object-cover"
            />
          </div>

          <Link
            href={profile.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${profile.label} profile`}
            className="portfolio-social-corner-link"
          >
            <XLogo aria-hidden="true" className="size-3.5" />
            <ArrowUpRightIcon aria-hidden="true" className="size-3 text-muted-foreground" />
          </Link>
        </div>

        <div className="mt-2.5">
          <p className="font-pixel text-type-ui leading-[1.25] text-foreground">{profile.name}</p>
          <p className="mt-0.5 font-mono text-type-caption leading-[1.35] text-muted-foreground">
            {profile.handle}
          </p>
        </div>

        <p className="mt-2 text-pretty font-sans text-[13px] leading-[1.45] text-foreground/90">
          {profile.bio}
        </p>
      </div>
    </div>
  );
}

function LinkedInPreviewCard() {
  const profile = socialPreviewProfiles.linkedin;

  return (
    <div className="portfolio-social-card-inner w-[292px]">
      <SocialCardBanner banner={profile.banner} />

      <div className="portfolio-social-profile-body">
        <div className="portfolio-social-profile-top">
          <div className="portfolio-social-avatar">
            <Image
              src={profile.avatar}
              alt={profile.name}
              width={56}
              height={56}
              loading="eager"
              decoding="async"
              unoptimized
              className="size-full object-cover"
            />
          </div>

          <Link
            href={profile.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${profile.label} profile`}
            className="portfolio-social-corner-link"
          >
            <LinkedinIcon aria-hidden="true" className="size-3.5" strokeWidth={1.8} />
            <ArrowUpRightIcon aria-hidden="true" className="size-3 text-muted-foreground" />
          </Link>
        </div>

        <div className="mt-2.5">
          <p className="font-pixel text-type-ui leading-[1.25] text-foreground">{profile.name}</p>
          <p className="mt-1 text-pretty font-sans text-[13px] leading-[1.4] text-foreground/90">
            {profile.headline}
          </p>
          <p className="mt-1.5 font-mono text-[11px] leading-[1.35] text-muted-foreground">
            {profile.location} · {profile.institution}
          </p>
        </div>
      </div>
    </div>
  );
}

function YouTubePreviewCard() {
  const profile = socialPreviewProfiles.youtube;

  return (
    <div className="portfolio-social-card-inner w-[292px]">
      <SocialCardBanner banner={profile.banner} />

      <div className="portfolio-social-profile-body">
        <div className="portfolio-social-profile-top">
          <div className="portfolio-social-avatar">
            <Image
              src={profile.avatar}
              alt={profile.name}
              width={56}
              height={56}
              loading="eager"
              decoding="async"
              unoptimized
              className="size-full object-cover"
            />
          </div>

          <Link
            href={profile.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${profile.label} channel`}
            className="portfolio-social-corner-link"
          >
            <YoutubeIcon aria-hidden="true" className="size-3.5" strokeWidth={1.8} />
            <ArrowUpRightIcon aria-hidden="true" className="size-3 text-muted-foreground" />
          </Link>
        </div>

        <div className="mt-2.5">
          <p className="font-pixel text-type-ui leading-[1.25] text-foreground">{profile.name}</p>
          <p className="mt-0.5 font-mono text-type-caption leading-[1.35] text-muted-foreground">
            {profile.handle} · {profile.subscribers}
          </p>
        </div>
      </div>
    </div>
  );
}

function SocialPreviewBody({
  id,
  githubPreview,
}: {
  id: SocialPreviewId;
  githubPreview?: GithubHoverData;
}) {
  switch (id) {
    case "github":
      return <GithubPreviewCard githubPreview={githubPreview} />;
    case "x":
      return <XPreviewCard />;
    case "linkedin":
      return <LinkedInPreviewCard />;
    case "youtube":
      return <YouTubePreviewCard />;
  }
}

export type SocialPreviewLinkProps = {
  id: SocialPreviewId;
  githubPreview?: GithubHoverData;
  side?: "top" | "bottom";
  align?: "start" | "center" | "end";
  children: ReactNode;
};

export function SocialPreviewLink({
  id,
  githubPreview,
  side = "top",
  align = "center",
  children,
}: SocialPreviewLinkProps) {
  useEffect(() => {
    if (hasWarmedSocialImages) return;
    if (typeof window.requestIdleCallback === "function") {
      const handle = window.requestIdleCallback(warmSocialPreviewImages, { timeout: 1500 });
      return () => window.cancelIdleCallback(handle);
    }
    const timer = globalThis.setTimeout(warmSocialPreviewImages, 800);
    return () => globalThis.clearTimeout(timer);
  }, []);

  return (
    <HoverCard openDelay={90} closeDelay={140}>
      <HoverCardTrigger
        asChild
        onPointerEnter={warmSocialPreviewImages}
        onFocus={warmSocialPreviewImages}
      >
        {children}
      </HoverCardTrigger>
      <HoverCardContent
        side={side}
        align={align}
        sideOffset={10}
        collisionPadding={16}
        className="portfolio-social-card"
      >
        <SocialPreviewBody id={id} githubPreview={githubPreview} />
      </HoverCardContent>
    </HoverCard>
  );
}

export function SocialInlineLinks({
  githubPreview,
}: {
  githubPreview?: GithubHoverData;
}) {
  return (
    <div className="portfolio-social-dock-row">
      <div className="portfolio-social-dock" role="group" aria-label="Social profiles">
        {socialAppItems.map((item) => {
          const profile = socialPreviewProfiles[item.id];
          const Icon = item.Icon;

          return (
            <SocialPreviewLink
              key={item.id}
              id={item.id}
              githubPreview={item.id === "github" ? githubPreview : undefined}
              side="top"
              align={item.align}
            >
              <Link
                href={profile.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={profile.label}
                className="portfolio-social-app-icon"
                data-brand={item.id}
              >
                <Icon aria-hidden="true" className="portfolio-social-app-glyph" />
              </Link>
            </SocialPreviewLink>
          );
        })}
      </div>

      <span className="portfolio-social-hint" aria-hidden="true">
        <HandDrawnArrow className="portfolio-social-hint-arrow" />
        <span className="portfolio-social-hint-text">psst, hover on me</span>
      </span>
    </div>
  );
}
