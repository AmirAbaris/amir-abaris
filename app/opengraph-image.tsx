import { readFileSync } from "node:fs";
import { join } from "node:path";
import { profile } from "@/lib/profile-data";
import { seoConfig } from "@/lib/seo";
import {
  OG_CONTENT_TYPE,
  OG_SIZE,
  renderPortfolioOgImage,
} from "@/lib/seo/og-card";

export const alt = `${seoConfig.name} - ${seoConfig.jobTitle}`;
export const contentType = OG_CONTENT_TYPE;
export const size = OG_SIZE;

export default function Image() {
  const portraitBase64 = readFileSync(
    join(process.cwd(), "public", seoConfig.profileImage),
  ).toString("base64");

  const stackItems = profile.stackLine
    .split("·")
    .map((item) => item.trim())
    .filter(Boolean);

  return renderPortfolioOgImage({
    name: seoConfig.name,
    role: seoConfig.jobTitle,
    summary:
      "Building and shipping products end to end — web platforms, APIs, AI agents, and open-source tools.",
    stackItems,
    location: profile.location,
    handle: seoConfig.twitterCreator,
    portraitBase64,
  });
}
