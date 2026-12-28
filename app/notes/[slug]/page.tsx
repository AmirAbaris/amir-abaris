import type { Metadata } from "next";
import type { ComponentType } from "react";
import { notFound } from "next/navigation";

import { ColorInUiSection } from "@/components/color-in-ui-section";
import { DesignNoteDetail } from "@/components/design-note-detail";
import { EditorialHierarchySection } from "@/components/editorial-hierarchy-section";
import { InterfaceDetailsSection } from "@/components/interface-details-section";
import { LawsOfUxSection } from "@/components/laws-of-ux-section";
import { NoteLocaleProvider } from "@/components/note-locale-provider";
import { PortfolioRedesignSection } from "@/components/portfolio-redesign-section";
import { getAllDesignNoteSlugs, getDesignNote } from "@/lib/design-notes-data";
import { createPageMetadata } from "@/lib/seo";
import { buildDesignNoteJsonLd } from "@/lib/seo/json-ld";

const noteCustomSections: Partial<Record<string, ComponentType>> = {
  "portfolio-ui-evolution": PortfolioRedesignSection,
  "interface-details": InterfaceDetailsSection,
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

  return createPageMetadata({
    title: `${note.title} — Note`,
    description: note.summary,
    path: `/notes/${note.slug}`,
    type: "article",
    publishedTime: note.date,
    hasOwnOgImage: true,
  });
}

export default async function DesignNotePage({ params }: PageProps) {
  const { slug } = await params;
  const note = getDesignNote(slug);
  if (!note) notFound();

  const jsonLd = buildDesignNoteJsonLd(note);

  const CustomSection = noteCustomSections[note.slug];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <NoteLocaleProvider>
        <DesignNoteDetail note={note}>
          {CustomSection ? <CustomSection /> : null}
        </DesignNoteDetail>
      </NoteLocaleProvider>
    </>
  );
}