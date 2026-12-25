import type { StaticImageData } from "next/image";

import { profile } from "@/lib/profile-data";
import { education } from "@/lib/site-data";
import sharedBannerImage from "@/public/images/social/banner.webp";
import githubAvatarImage from "@/public/images/social/github-avatar.webp";
import linkedinAvatarImage from "@/public/images/social/linkedin-avatar.webp";
import xAvatarImage from "@/public/images/social/x-avatar.webp";
import youtubeAvatarImage from "@/public/images/social/youtube-avatar.webp";

export const sharedSocialBanner: StaticImageData = sharedBannerImage;

export const socialPreviewImageUrls = [
  sharedBannerImage.src,
  linkedinAvatarImage.src,
  xAvatarImage.src,
  githubAvatarImage.src,
  youtubeAvatarImage.src,
] as const;

export type SocialPreviewId = "linkedin" | "x" | "github" | "youtube";

export type LinkedInPreviewProfile = {
  id: "linkedin";
  label: "LinkedIn";
  href: string;
  name: string;
  headline: string;
  location: string;
  institution: string;
  avatar: StaticImageData;
  banner: StaticImageData;
};

export type XPreviewProfile = {
  id: "x";
  label: "X";
  href: string;
  name: string;
  handle: string;
  bio: string;
  avatar: StaticImageData;
  banner: StaticImageData;
};

export type GithubPreviewProfile = {
  id: "github";
  label: "GitHub";
  href: string;
  name: string;
  handle: string;
  bio: string;
  avatar: StaticImageData;
};

export type YouTubePreviewProfile = {
  id: "youtube";
  label: "YouTube";
  href: string;
  name: string;
  handle: string;
  subscribers: string;
  avatar: StaticImageData;
  banner: StaticImageData;
};

export type SocialPreviewProfile =
  | LinkedInPreviewProfile
  | XPreviewProfile
  | GithubPreviewProfile
  | YouTubePreviewProfile;

export const socialPreviewProfiles: {
  linkedin: LinkedInPreviewProfile;
  x: XPreviewProfile;
  github: GithubPreviewProfile;
  youtube: YouTubePreviewProfile;
} = {
  linkedin: {
    id: "linkedin",
    label: "LinkedIn",
    href: profile.links.linkedin,
    name: profile.name,
    headline: `${profile.noun} · TypeScript, Next.js, Node.js`,
    location: profile.location,
    institution: education.institution,
    avatar: linkedinAvatarImage,
    banner: sharedBannerImage,
  },
  x: {
    id: "x",
    label: "X",
    href: profile.links.x,
    name: "Amir Abaris",
    handle: "@abaris_aa",
    bio: "building stuff",
    avatar: xAvatarImage,
    banner: sharedBannerImage,
  },
  github: {
    id: "github",
    label: "GitHub",
    href: profile.links.github,
    name: "Abaris",
    handle: "AmirAbaris",
    bio: "hi.",
    avatar: githubAvatarImage,
  },
  youtube: {
    id: "youtube",
    label: "YouTube",
    href: profile.links.youtube,
    name: "Amir Abaris",
    handle: "@abaris-aa",
    subscribers: "66 subscribers",
    avatar: youtubeAvatarImage,
    banner: sharedBannerImage,
  },
};
