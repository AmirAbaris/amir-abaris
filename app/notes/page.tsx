import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";

import { DesignNoteCard } from "@/components/design-note-card";
import { SectionReveal } from "@/components/section-reveal";
import { ThemeToggle } from "@/components/theme-toggle";
import { TooltipProvider } from "@/components/ui/tooltip";
import { designNotes } from "@/lib/design-notes-data";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Notes",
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
        <TooltipProvider delayDuration={200}>
          <ThemeToggle />
        </TooltipProvider>
      </header>

      <SectionReveal immediate y={8} className="mt-8">
        <h1 className="font-display text-balance text-type-title font-semibold tracking-[-0.025em] leading-[1.15] text-foreground">Notes</h1>
        <p className="portfolio-note-section-lead mt-3">
          Distilled UI craft—readable on its own, with links when you want the primary sources.
        </p>
      </SectionReveal>

      <SectionReveal immediate y={10} delay={0.07} className="portfolio-note-grid mt-10">
        {designNotes.map((note) => (
          <DesignNoteCard key={note.slug} note={note} />
        ))}
      </SectionReveal>
    </main>
  );
}
