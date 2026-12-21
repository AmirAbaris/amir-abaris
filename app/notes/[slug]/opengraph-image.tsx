import { getCategoryLabel, getDesignNote } from "@/lib/design-notes-data";
import { seoConfig } from "@/lib/seo";
import {
  OG_CONTENT_TYPE,
  OG_SIZE,
  renderDesignNoteOgImage,
} from "@/lib/seo/og-card";

export const alt = `Design note by ${seoConfig.name}`;
export const contentType = OG_CONTENT_TYPE;
export const size = OG_SIZE;

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function Image({ params }: Props) {
  const { slug } = await params;
  const note = getDesignNote(slug);

  if (!note) {
    return renderDesignNoteOgImage({
      title: "Design notes",
      subtitle: "UI craft, constraints, and coded studies",
      summary: seoConfig.description,
      category: "Design",
      date: "2026",
      slug,
      authorName: seoConfig.name,
    });
  }

  return renderDesignNoteOgImage({
    title: note.title,
    subtitle: note.subtitle,
    summary: note.summary,
    category: getCategoryLabel(note.category),
    date: note.date,
    slug: note.slug,
    authorName: seoConfig.name,
  });
}
