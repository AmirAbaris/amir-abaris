import type { Metadata } from "next";
import { profile } from "@/lib/profile-data";
import { skillGroups } from "@/lib/skills-data";

const [city, country] = profile.location.split(",").map((part) => part.trim());

export const seoConfig = {
  name: profile.name,
  title: `${profile.name} | ${profile.noun}`,
  titleTemplate: `%s | ${profile.name}`,
  description:
    "Software Engineer building and shipping products end to end—from web platforms and APIs to AI agents and open-source tools across TypeScript, Next.js, Node.js, Python/FastAPI, Go, and PostgreSQL.",
  locale: "en_US",
  category: "technology",
  jobTitle: profile.noun,
  location: {
    city: city || "Karaj",
    country: country || "Iran",
  },
  email: profile.email,
  phone: profile.phone,
  twitterCreator: "@abaris_aa",
  profileImage: "/images/real_aba.jpeg",
  keywords: [
    profile.name,
    "Full-Stack Developer",
    "Full Stack Developer",
    "Applied AI Developer",
    "Software Engineer",
    "Open-Source Developer Tools",
    "برنامه‌نویس فول‌استک",
    "TypeScript Developer",
    "Node.js Developer",
    "Next.js Developer",
    "PostgreSQL",
    "FastAPI",
    "Python",
    "Go Developer",
    "NestJS",
    "Drizzle ORM",
    "RAG",
    "AI Agents",
    "React Developer",
    "React Native Developer",
    "Angular Developer",
    "Swift Developer",
    "Karaj Full-Stack Developer",
  ],
  links: profile.links,
  skills: [
    ...skillGroups.flatMap((group) => group.skills),
    "Full-Stack Architecture",
    "Open-Source Developer Tools",
    "Design Systems",
    "Web Accessibility",
  ],
} as const;

export function getSiteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
    /\/+$/,
    "",
  );
}

export function getSiteHost() {
  try {
    const { host } = new URL(getSiteUrl());
    return host.startsWith("localhost") ? "amirabaris.dev" : host;
  } catch {
    return "amirabaris.dev";
  }
}

export function getAbsoluteUrl(path = "/") {
  return new URL(path, `${getSiteUrl()}/`).toString();
}

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  hasOwnOgImage?: boolean;
};

export function createPageMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  hasOwnOgImage = false,
}: PageMetadataInput): Metadata {
  const fullTitle = `${title} | ${seoConfig.name}`;
  const sharedImage = {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: `${seoConfig.name} - ${seoConfig.jobTitle}`,
  };

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: seoConfig.name,
      locale: seoConfig.locale,
      type,
      ...(publishedTime ? { publishedTime } : {}),
      ...(hasOwnOgImage ? {} : { images: [sharedImage] }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      creator: seoConfig.twitterCreator,
      ...(hasOwnOgImage ? {} : { images: [sharedImage.url] }),
    },
  };
}
