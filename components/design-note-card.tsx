import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";

import { DesignNoteCover } from "@/components/design-note-cover";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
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
    <Card className="portfolio-note-card gap-0 py-0">
      <Link href={`/notes/${note.slug}`} className="portfolio-note-card-link">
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
              <Badge variant="secondary" className="portfolio-note-tag">
                {getCategoryLabel(note.category)}
              </Badge>
              <span className="portfolio-note-dot" aria-hidden="true" />
              <time
                dateTime={note.date}
                className="font-mono text-type-caption leading-[1.4] tabular-nums text-muted-foreground"
              >
                {formattedDate}
              </time>
            </div>
            <ArrowUpRightIcon aria-hidden="true" className="portfolio-note-card-arrow size-3.5" />
          </div>
          <h3 className="portfolio-note-card-title">{note.title}</h3>
          <p className="portfolio-note-card-summary">{note.subtitle}</p>
        </div>
      </Link>
    </Card>
  );
}
