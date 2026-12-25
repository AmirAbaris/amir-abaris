import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";

import { DesignNoteCard } from "@/components/design-note-card";
import { designNotes } from "@/lib/design-notes-data";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Design notes",
  description:
    "Design studies on typography, layout, motion, and UX—constraints, references, and artifacts from Amir’s portfolio.",
  path: "/notes",
});

export default function DesignNotesIndexPage() {
  return (
    <main id="main" className="portfolio-shell">
      <header className="portfolio-note-detail-header">
        <Link href="/" className="portfolio-quiet-link portfolio-clickable">
          <ArrowLeftIcon aria-hidden="true" className="size-3.5" />
          Portfolio
        </Link>
      </header>

      <div className="mt-8">
        <h1 className="font-pixel text-balance text-type-title leading-[1.2] text-foreground">Design notes</h1>
        <p className="portfolio-note-section-lead mt-3">
          Distilled UI craft—readable on its own, with links when you want the primary sources.
        </p>
      </div>

      <div className="portfolio-note-grid mt-10">
        {designNotes.map((note) => (
          <DesignNoteCard key={note.slug} note={note} />
        ))}
      </div>
    </main>
  );
}