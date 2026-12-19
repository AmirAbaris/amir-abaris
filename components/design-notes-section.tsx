import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";

import { DesignNoteCard } from "@/components/design-note-card";
import { designNotes } from "@/lib/design-notes-data";

export function DesignNotesSection() {
  return (
    <section id="design-notes" aria-labelledby="design-notes-heading" className="portfolio-section">
      <div className="portfolio-section-heading">
        <h2 id="design-notes-heading">Design notes</h2>
        {designNotes.length > 1 ? (
          <Link href="/notes" className="portfolio-quiet-link portfolio-clickable">
            All notes
            <ArrowUpRightIcon aria-hidden="true" className="size-3" />
          </Link>
        ) : null}
      </div>
      <p className="portfolio-note-section-lead">
        Notes you can actually learn from—rules distilled for product UI, plus what I tried in Figma or code.
      </p>
      <div className="portfolio-note-grid">
        {designNotes.map((note) => (
          <DesignNoteCard key={note.slug} note={note} />
        ))}
      </div>
    </section>
  );
}