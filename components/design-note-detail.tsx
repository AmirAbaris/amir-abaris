import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeftIcon, ArrowUpRightIcon } from "lucide-react";

import { type DesignNote, getCategoryLabel } from "@/lib/design-notes-data";

type DesignNoteDetailProps = {
  note: DesignNote;
  children?: ReactNode;
};

export function DesignNoteDetail({ note, children }: DesignNoteDetailProps) {
  const formattedDate = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(note.date));

  return (
    <main id="main" className="portfolio-shell portfolio-note-detail">
      <header className="portfolio-note-detail-header">
        <Link href="/#design-notes" className="portfolio-quiet-link portfolio-clickable">
          <ArrowLeftIcon aria-hidden="true" className="size-3.5" />
          Design notes
        </Link>
      </header>

      <div className="portfolio-note-cover-wrap portfolio-note-cover-wrap-hero mt-8">
        <Image
          src={note.coverSrc}
          alt={note.coverAlt}
          fill
          className="portfolio-note-cover-image object-cover"
          sizes="(max-width: 696px) 100vw, 696px"
          priority
        />
      </div>

      <article className="portfolio-note-article">
        <div className="portfolio-note-article-meta">
          <span className="portfolio-note-tag">{getCategoryLabel(note.category)}</span>
          <span className="portfolio-note-dot" aria-hidden="true" />
          <time dateTime={note.date} className="font-mono text-[11px] tabular-nums text-muted-foreground">
            {formattedDate}
          </time>
        </div>

        <h1 className="portfolio-note-title">{note.title}</h1>
        <p className="portfolio-note-lead">{note.summary}</p>

        {note.sections.map((section) => (
          <section
            key={section.title}
            className="portfolio-note-block"
            aria-labelledby={`${note.slug}-section-${section.title}`}
          >
            <h2 id={`${note.slug}-section-${section.title}`} className="portfolio-note-block-heading">
              {section.title}
            </h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph} className="portfolio-note-prose">
                {paragraph}
              </p>
            ))}
            {section.bullets && section.bullets.length > 0 ? (
              <ul className="portfolio-note-list">
                {section.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}

        {children}

        {note.images?.map((image) => (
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
          <section className="portfolio-note-block portfolio-note-sources" aria-labelledby={`${note.slug}-sources`}>
            <h2 id={`${note.slug}-sources`} className="portfolio-note-block-heading">
              Sources
            </h2>
            <p className="portfolio-note-prose portfolio-note-sources-intro">
              Paraphrased for UI; see originals for depth.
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
                    {source.label}
                    <ArrowUpRightIcon aria-hidden="true" className="size-3.5 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
    </main>
  );
}