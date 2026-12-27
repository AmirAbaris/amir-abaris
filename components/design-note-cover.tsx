import Image from "next/image";

import { type DesignNote } from "@/lib/design-notes-data";
import { cn } from "@/lib/utils";

type DesignNoteCoverProps = {
  note: Pick<DesignNote, "coverSrc" | "coverLightSrc" | "coverAlt">;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

const COVER_ASSET_VERSION = "v2";

function versionedCoverSrc(src: string) {
  return src.includes("?") ? `${src}&v=${COVER_ASSET_VERSION}` : `${src}?v=${COVER_ASSET_VERSION}`;
}

export function DesignNoteCover({
  note,
  className,
  sizes = "(max-width: 696px) 100vw, 696px",
  priority = false,
}: DesignNoteCoverProps) {
  if (!note.coverLightSrc) {
    return (
      <Image
        src={versionedCoverSrc(note.coverSrc)}
        alt={note.coverAlt}
        fill
        className={cn("portfolio-note-cover-image object-cover", className)}
        sizes={sizes}
        priority={priority}
      />
    );
  }

  return (
    <>
      <Image
        src={versionedCoverSrc(note.coverLightSrc)}
        alt={note.coverAlt}
        fill
        className={cn("portfolio-note-cover-image object-cover dark:hidden", className)}
        sizes={sizes}
        priority={priority}
      />
      <Image
        src={versionedCoverSrc(note.coverSrc)}
        alt={note.coverAlt}
        fill
        className={cn("portfolio-note-cover-image hidden object-cover dark:block", className)}
        sizes={sizes}
        priority={priority}
      />
    </>
  );
}
