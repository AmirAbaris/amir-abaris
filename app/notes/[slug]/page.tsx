import type { Metadata } from "next";
import type { ComponentType } from "react";
import { notFound } from "next/navigation";

import { ColorInUiSection } from "@/components/color-in-ui-section";
import { DesignNoteDetail } from "@/components/design-note-detail";
import { EditorialHierarchySection } from "@/components/editorial-hierarchy-section";
import { LawsOfUxSection } from "@/components/laws-of-ux-section";
import { getAllDesignNoteSlugs, getDesignNote } from "@/lib/design-notes-data";
import { getAbsoluteUrl } from "@/lib/seo";

const noteCustomSections: Partial<Record<string, ComponentType>> = {
  "color-in-ui-design": ColorInUiSection,
  "laws-of-ux": LawsOfUxSection,
  "editorial-typographic-hierarchy": EditorialHierarchySection,
};

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllDesignNoteSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = getDesignNote(slug);
  if (!note) return {};

  const title = `${note.title} — Design note`;
  const description = note.summary;

  return {
    title,
    description,
    alternates: {
      canonical: `/notes/${note.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `/notes/${note.slug}`,
      type: "article",
      publishedTime: note.date,
      images: [{ url: note.coverSrc, alt: note.coverAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [note.coverSrc],
    },
  };
}

export default async function DesignNotePage({ params }: PageProps) {
  const { slug } = await params;
  const note = getDesignNote(slug);
  if (!note) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: note.title,
    description: note.summary,
    datePublished: note.date,
    image: getAbsoluteUrl(note.coverSrc),
    author: { "@type": "Person", name: "Amir Mahdi Zarei Nejad" },
  };

  const CustomSection = noteCustomSections[note.slug];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <DesignNoteDetail note={note}>
        {CustomSection ? <CustomSection /> : null}
      </DesignNoteDetail>
    </>
  );
}