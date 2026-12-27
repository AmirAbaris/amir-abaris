import type { Metadata } from "next";

import { DesignNotesIndexView } from "@/components/design-notes-index-view";
import { designNotes } from "@/lib/design-notes-data";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Notes",
  description:
    "Design studies on typography, layout, motion, and UX—constraints, references, and artifacts from Amir’s portfolio.",
  path: "/notes",
});

export default function DesignNotesIndexPage() {
  return <DesignNotesIndexView notes={designNotes} />;
}
