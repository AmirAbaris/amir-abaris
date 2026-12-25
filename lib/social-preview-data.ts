import { profile } from "@/lib/profile-data";
import { education } from "@/lib/site-data";

export type SocialPreviewId = "linkedin" | "x" | "github" | "youtube";

export type LinkedInPreviewProfile = {
  id: "linkedin";
  label: "LinkedIn";
  href: string;
  name: string;
  headline: string;
  location: string;
  institution: string;
  avatar: string;
  banner?: string;
};

export type XPreviewProfile = {
  id: "x";
  label: "X";
  href: string;
  name: string;
  handle: string;
  bio: string;
  avatar: string;
  banner: string;
};

export type GithubPreviewProfile = {
  id: "github";
  label: "GitHub";
  href: string;
  name: string;
  handle: string;
  bio: string;
  avatar: string;
};

export type YouTubePreviewProfile = {
  id: "youtube";
  label: "YouTube";
  href: string;
  name: string;
  handle: string;
  subscribers: string;
  avatar: string;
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
    avatar: "/images/real_aba.jpeg",
  },
  x: {
    id: "x",
    label: "X",
    href: profile.links.x,
    name: "Amir Abaris",
    handle: "@abaris_aa",
    bio: "building stuff",
    avatar: "/images/social/x-avatar.jpg",
    banner: "/images/social/x-banner.jpg",
  },
  github: {
    id: "github",
    label: "GitHub",
    href: profile.links.github,
    name: "Abaris",
    handle: "AmirAbaris",
    bio: "hi.",
    avatar: "/images/social/github-avatar.jpg",
  },
  youtube: {
    id: "youtube",
    label: "YouTube",
    href: profile.links.youtube,
    name: "Amir Abaris",
    handle: "@abaris-aa",
    subscribers: "66 subscribers",
    avatar: "/images/social/youtube-avatar.jpg",
  },
};
