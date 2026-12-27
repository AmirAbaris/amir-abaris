"use client";

import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";

import { DesignNoteCard } from "@/components/design-note-card";
import { NoteLanguageSwitcher } from "@/components/note-language-switcher";
import { useNoteLocale } from "@/components/note-locale-provider";
import { designNotes } from "@/lib/design-notes-data";

const LANDING_NOTES_LIMIT = 3;

export function DesignNotesSection() {
  const { locale, isFa } = useNoteLocale();
  const featuredNotes = designNotes.slice(0, LANDING_NOTES_LIMIT);
  const allNotesHref = isFa ? "/notes?lang=fa" : "/notes";

  return (
    <section id="notes" aria-labelledby="notes-heading" className="portfolio-section">
      <div className="portfolio-section-heading">
        <h2 id="notes-heading">Notes</h2>
        <div className="flex items-center gap-3">
          <NoteLanguageSwitcher />
          {designNotes.length > LANDING_NOTES_LIMIT ? (
            <Link href={allNotesHref} className="portfolio-quiet-link portfolio-clickable">
              {isFa ? (
                <span lang="fa" className="note-locale-fa">
                  همه‌ی یادداشت‌ها
                </span>
              ) : (
                "All notes"
              )}
              <ArrowUpRightIcon aria-hidden="true" className="size-3" />
            </Link>
          ) : null}
        </div>
      </div>
      <p
        className={isFa ? "portfolio-note-section-lead note-locale-fa" : "portfolio-note-section-lead"}
        dir={isFa ? "rtl" : "ltr"}
        lang={locale}
      >
        {isFa
          ? "یادداشت‌هایی که واقعاً می‌شود از آن‌ها یاد گرفت؛ قواعد خلاصه‌شده برای طراحی رابط کاربری و تجربه‌های عملی در فیگما و کد."
          : "Notes you can actually learn from—rules distilled for product UI, plus what I tried in Figma or code."}
      </p>
      <div className="portfolio-note-grid">
        {featuredNotes.map((note) => (
          <DesignNoteCard key={note.slug} note={note} />
        ))}
      </div>
    </section>
  );
}
