"use client";

import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";

import { DesignNoteCard } from "@/components/design-note-card";
import { NoteLanguageSwitcher } from "@/components/note-language-switcher";
import { useNoteLocale } from "@/components/note-locale-provider";
import type { DesignNote } from "@/lib/design-notes-data";

type DesignNotesIndexViewProps = {
  notes: DesignNote[];
};

export function DesignNotesIndexView({ notes }: DesignNotesIndexViewProps) {
  const { locale, isFa } = useNoteLocale();

  return (
    <main
      id="main"
      dir={isFa ? "rtl" : "ltr"}
      lang={locale}
      className={isFa ? "portfolio-shell note-locale-fa" : "portfolio-shell"}
    >
      <header className="portfolio-note-detail-header">
        <Link href="/" className="portfolio-quiet-link portfolio-clickable">
          <ArrowLeftIcon
            aria-hidden="true"
            className={isFa ? "portfolio-rtl-flip size-3.5" : "size-3.5"}
          />
          {isFa ? "پورتفولیو" : "Portfolio"}
        </Link>
        <NoteLanguageSwitcher />
      </header>

      <div className="mt-8">
        <h1 className="font-pixel text-balance text-type-title leading-[1.2] text-foreground">
          {isFa ? "یادداشت‌ها" : "Notes"}
        </h1>
        <p className="portfolio-note-section-lead mt-3">
          {isFa
            ? "نکته‌های خلاصه‌شده درباره‌ی طراحی و مهندسی محصول؛ به‌تنهایی خواندنی، همراه با لینک به منابع اصلی."
            : "Distilled UI craft—readable on its own, with links when you want the primary sources."}
        </p>
      </div>

      <div className="portfolio-note-grid mt-10">
        {notes.map((note) => (
          <DesignNoteCard key={note.slug} note={note} />
        ))}
      </div>
    </main>
  );
}
