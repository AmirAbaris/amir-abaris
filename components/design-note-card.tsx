"use client";

import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";

import { DesignNoteCover } from "@/components/design-note-cover";
import { useNoteLocale } from "@/components/note-locale-provider";
import {
  type DesignNote,
  getCategoryLabel,
  getLocalizedDesignNote,
} from "@/lib/design-notes-data";
import { formatNoteDate } from "@/lib/note-locale";

type DesignNoteCardProps = {
  note: DesignNote;
};

export function DesignNoteCard({ note }: DesignNoteCardProps) {
  const { locale, isFa } = useNoteLocale();
  const localized = getLocalizedDesignNote(note, locale);
  const formattedDate = formatNoteDate(note.date, locale, "short");
  const href = isFa ? `/notes/${note.slug}?lang=fa` : `/notes/${note.slug}`;

  return (
    <article
      className={isFa ? "portfolio-note-card note-locale-fa" : "portfolio-note-card"}
      dir={isFa ? "rtl" : "ltr"}
      lang={locale}
    >
      <Link href={href} className="portfolio-note-card-link">
        <div className="portfolio-note-card-cover">
          <DesignNoteCover
            note={note}
            className="portfolio-note-card-cover-image"
            sizes="(max-width: 560px) calc(100vw - 44px), 192px"
          />
        </div>
        <div className="portfolio-note-card-body">
          <div className="portfolio-note-card-meta">
            <div className="portfolio-note-card-meta-group">
              <span className="portfolio-note-tag">{getCategoryLabel(note.category, locale)}</span>
              <span className="portfolio-note-dot" aria-hidden="true" />
              <time
                dateTime={note.date}
                className="font-mono text-type-caption leading-[1.4] tabular-nums text-muted-foreground"
              >
                {formattedDate}
              </time>
            </div>
            <ArrowUpRightIcon
              aria-hidden="true"
              className={
                isFa
                  ? "portfolio-note-card-arrow portfolio-rtl-flip size-3.5"
                  : "portfolio-note-card-arrow size-3.5"
              }
            />
          </div>
          <h3 className="portfolio-note-card-title">{localized.title}</h3>
          <p className="portfolio-note-card-summary">{localized.subtitle}</p>
        </div>
      </Link>
    </article>
  );
}
