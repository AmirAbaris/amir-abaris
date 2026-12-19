import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";

import { type DesignNote, getCategoryLabel } from "@/lib/design-notes-data";

type DesignNoteCardProps = {
  note: DesignNote;
};

export function DesignNoteCard({ note }: DesignNoteCardProps) {
  const formattedDate = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(note.date));

  return (
    <article className="portfolio-note-card">
      <Link href={`/notes/${note.slug}`} className="portfolio-note-card-link group">
        <div className="portfolio-note-cover-wrap">
          <Image
            src={note.coverSrc}
            alt={note.coverAlt}
            fill
            className="portfolio-note-cover-image object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] motion-reduce:transform-none"
            sizes="(max-width: 696px) 100vw, 696px"
            priority={note.slug === "type-only-changelog"}
          />
        </div>
        <div className="portfolio-note-card-body">
          <div className="portfolio-note-card-meta">
            <span className="portfolio-note-tag">{getCategoryLabel(note.category)}</span>
            <span className="portfolio-note-dot" aria-hidden="true" />
            <time dateTime={note.date} className="font-mono text-[11px] tabular-nums text-muted-foreground">
              {formattedDate}
            </time>
          </div>
          <h3 className="portfolio-note-card-title">{note.title}</h3>
          <p className="portfolio-note-card-summary">{note.subtitle}</p>
          <span className="portfolio-note-card-cta">
            Read note
            <ArrowUpRightIcon aria-hidden="true" className="size-3.5" />
          </span>
        </div>
      </Link>
    </article>
  );
}