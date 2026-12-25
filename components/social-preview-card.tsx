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
    <HoverCard openDelay={120} closeDelay={140}>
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
    <p className="portfolio-social-inline">
      Find me on{" "}
      <SocialPreviewLink id="linkedin" side="top" align="start">
        <Link
          href={socialPreviewProfiles.linkedin.href}
          target="_blank"
          rel="noopener noreferrer"
          className="portfolio-inline-emphasis portfolio-social-inline-link"
        >
          LinkedIn
        </Link>
      </SocialPreviewLink>
      ,{" "}
      <SocialPreviewLink id="x" side="top" align="center">
        <Link
          href={socialPreviewProfiles.x.href}
          target="_blank"
          rel="noopener noreferrer"
          className="portfolio-inline-emphasis portfolio-social-inline-link"
        >
          X
        </Link>
      </SocialPreviewLink>
      ,{" "}
      <SocialPreviewLink id="github" githubPreview={githubPreview} side="top" align="center">
        <Link
          href={socialPreviewProfiles.github.href}
          target="_blank"
          rel="noopener noreferrer"
          className="portfolio-inline-emphasis portfolio-social-inline-link"
        >
          GitHub
        </Link>
      </SocialPreviewLink>
      , and{" "}
      <SocialPreviewLink id="youtube" side="top" align="end">
        <Link
          href={socialPreviewProfiles.youtube.href}
          target="_blank"
          rel="noopener noreferrer"
          className="portfolio-inline-emphasis portfolio-social-inline-link"
        >
          YouTube
        </Link>
      </SocialPreviewLink>
      .
    </p>
  );
}
