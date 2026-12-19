import type { MetadataRoute } from "next";
import { getAllDesignNoteSlugs } from "@/lib/design-notes-data";
import { getAbsoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const noteEntries = getAllDesignNoteSlugs().map((slug) => ({
    url: getAbsoluteUrl(`/notes/${slug}`),
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    {
      url: getAbsoluteUrl("/"),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: getAbsoluteUrl("/notes"),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    ...noteEntries,
    {
      url: getAbsoluteUrl("/chat"),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
}
