import { profile } from "@/lib/profile-data";
import { education } from "@/lib/site-data";

export type SocialPreviewId = "linkedin" | "x" | "github";

export type LinkedInPreviewProfile = {
  id: "linkedin";
  label: "LinkedIn";
  href: string;
  name: string;
  headline: string;
  location: string;
  institution: string;
  status: string;
  avatar: string;
};

export type XPreviewProfile = {
  id: "x";
  label: "X";
  href: string;
  name: string;
  handle: string;
  bio: string;
  location: string;
  stack: string;
  avatar: string;
};

export type GithubPreviewProfile = {
  id: "github";
  label: "GitHub";
  href: string;
  handle: string;
};

export type SocialPreviewProfile =
  | LinkedInPreviewProfile
  | XPreviewProfile
  | GithubPreviewProfile;

export const socialPreviewProfiles: {
  linkedin: LinkedInPreviewProfile;
  x: XPreviewProfile;
  github: GithubPreviewProfile;
} = {
  linkedin: {
    id: "linkedin",
    label: "LinkedIn",
    href: profile.links.linkedin,
    name: profile.name,
    headline: `${profile.noun} · TypeScript, Next.js, Node.js`,
    location: profile.location,
    institution: education.institution,
    status: "Open to roles · Hybrid / Remote",
    avatar: "/images/real_aba.jpeg",
  },
  x: {
    id: "x",
    label: "X",
    href: profile.links.x,
    name: "Amir Mahdi",
    handle: "@abaris_aa",
    bio: profile.summary,
    location: profile.location,
    stack: "TypeScript · Next.js · Node.js",
    avatar: "/images/real_aba.jpeg",
  },
  github: {
    id: "github",
    label: "GitHub",
    href: profile.links.github,
    handle: "AmirAbaris",
  },
};
