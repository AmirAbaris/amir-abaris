"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeftIcon, ArrowUpRightIcon } from "lucide-react";

import { DesignNoteCover } from "@/components/design-note-cover";
import { NoteLanguageSwitcher } from "@/components/note-language-switcher";
import { useNoteLocale } from "@/components/note-locale-provider";
import { SectionReveal } from "@/components/section-reveal";
import { ThemeToggle } from "@/components/theme-toggle";
import { TooltipProvider } from "@/components/ui/tooltip";
import {
  type DesignNote,
  getCategoryLabel,
  getLocalizedDesignNote,
} from "@/lib/design-notes-data";
import { formatNoteDate } from "@/lib/note-locale";

type DesignNoteDetailProps = {
  note: DesignNote;
  children?: ReactNode;
};

export function DesignNoteDetail({ note, children }: DesignNoteDetailProps) {
  const { locale, isFa } = useNoteLocale();
  const localized = getLocalizedDesignNote(note, locale);
  const formattedDate = formatNoteDate(note.date, locale, "long");

  return (
    <main
      id="main"
      dir={isFa ? "rtl" : "ltr"}
      lang={locale}
      className={
        isFa
          ? "portfolio-shell portfolio-note-detail note-locale-fa"
          : "portfolio-shell portfolio-note-detail"
      }
    >
      <header className="portfolio-note-detail-header">
        <Link href="/#notes" className="portfolio-quiet-link portfolio-clickable">
          <ArrowLeftIcon
            aria-hidden="true"
            className={isFa ? "portfolio-rtl-flip size-3.5" : "size-3.5"}
          />
          {isFa ? "یادداشت‌ها" : "Notes"}
        </Link>
        <div className="flex items-center gap-2">
          <NoteLanguageSwitcher />
          <TooltipProvider delayDuration={200}>
            <ThemeToggle />
          </TooltipProvider>
        </div>
      </header>

      <SectionReveal immediate y={8} className="portfolio-note-cover-wrap portfolio-note-cover-wrap-hero mt-8">
        <DesignNoteCover note={note} priority />
      </SectionReveal>

      <SectionReveal immediate y={10} delay={0.07}>
      <article className="portfolio-note-article">
        <div className="portfolio-note-article-meta">
          <span className="portfolio-note-tag">{getCategoryLabel(note.category, locale)}</span>
          <span className="portfolio-note-dot" aria-hidden="true" />
          <time
            dateTime={note.date}
            className={
              isFa
                ? "portfolio-note-date-fa"
                : "font-mono text-type-caption leading-[1.4] tabular-nums text-muted-foreground"
            }
          >
            {formattedDate}
          </time>
        </div>

        <h1 className="portfolio-note-title">{localized.title}</h1>
        <p className="portfolio-note-lead">{localized.summary}</p>

        {localized.sections.map((section, idx) => (
          <section
            key={`${note.slug}-section-${idx}`}
            className="portfolio-note-block"
            aria-labelledby={`${note.slug}-section-${idx}`}
          >
            <h2 id={`${note.slug}-section-${idx}`} className="portfolio-note-block-heading">
              {section.title}
            </h2>
            {section.paragraphs?.map((paragraph, pIdx) => (
              <p key={pIdx} className="portfolio-note-prose">
                {paragraph}
              </p>
            ))}
            {section.bullets && section.bullets.length > 0 ? (
              <ul className="portfolio-note-list">
                {section.bullets.map((item, bIdx) => (
                  <li key={bIdx}>{item}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}

        {children}

        {localized.images?.map((image) => (
          <figure key={image.src} className="portfolio-note-figure">
            <div className="portfolio-note-figure-frame">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width ?? 1200}
                height={image.height ?? 800}
                className="h-auto w-full"
                sizes="(max-width: 696px) 100vw, 696px"
              />
            </div>
            {image.caption ? <figcaption className="portfolio-note-caption">{image.caption}</figcaption> : null}
          </figure>
        ))}

        {note.sources.length > 0 ? (
          <section
            className="portfolio-note-block portfolio-note-sources"
            aria-labelledby={`${note.slug}-sources`}
          >
            <h2 id={`${note.slug}-sources`} className="portfolio-note-block-heading">
              {isFa ? "منابع" : "Sources"}
            </h2>
            <p className="portfolio-note-prose portfolio-note-sources-intro">
              {localized.sourcesIntro ??
                (isFa
                  ? "خلاصه‌شده برای طراحی رابط کاربری؛ برای عمق بیشتر منابع اصلی را ببینید."
                  : "Paraphrased for UI; see originals for depth.")}
            </p>
            <ul className="portfolio-note-link-list">
              {note.sources.map((source) => (
                <li key={source.href}>
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="portfolio-note-external-link"
                  >
                    <bdi dir="ltr">{source.label}</bdi>
                    <ArrowUpRightIcon
                      aria-hidden="true"
                      className={isFa ? "portfolio-rtl-flip size-3.5 shrink-0" : "size-3.5 shrink-0"}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
      </SectionReveal>
    </main>
  );
}
