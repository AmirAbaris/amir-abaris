"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ChevronLeftIcon, ChevronRightIcon, XIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { ProjectScreenshot } from "@/lib/site-data";

export function ProjectGalleryStage({
  screenshots,
  label,
}: {
  screenshots: ProjectScreenshot[];
  label: string;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const lastOpenedIndexRef = useRef<number | null>(null);

  const count = screenshots.length;

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    const restoreIndex = lastOpenedIndexRef.current;
    if (restoreIndex !== null) {
      window.requestAnimationFrame(() => {
        triggerRefs.current[restoreIndex]?.focus();
      });
    }
  }, []);

  const showPrevious = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : (current - 1 + count) % count,
    );
  }, [count]);

  const showNext = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : (current + 1) % count,
    );
  }, [count]);

  const openLightbox = (index: number) => {
    lastOpenedIndexRef.current = index;
    setActiveIndex(index);
  };

  const isOpen = activeIndex !== null;

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPrevious();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeLightbox, showNext, showPrevious]);

  const activeShot = activeIndex !== null ? screenshots[activeIndex] : null;

  return (
    <div
      data-slot="project-gallery-stage"
      className="portfolio-showcase-gallery"
      role="region"
      aria-label={label}
    >
      <div className="portfolio-showcase-gallery-grid">
        {screenshots.map((shot, index) => (
          <figure key={shot.src} className="portfolio-showcase-gallery-item">
            <button
              ref={(node) => {
                triggerRefs.current[index] = node;
              }}
              type="button"
              className="portfolio-showcase-gallery-frame"
              onClick={() => openLightbox(index)}
              aria-label={`Inspect ${shot.caption} screenshot`}
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="(max-width: 519px) 72vw, 210px"
                className="portfolio-showcase-gallery-image"
              />
            </button>
            <figcaption className="portfolio-showcase-gallery-caption">
              {shot.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      {activeShot !== null && activeIndex !== null && typeof document !== "undefined"
        ? createPortal(
            <div
              className="portfolio-lightbox-backdrop"
              role="dialog"
              aria-modal="true"
              aria-label={activeShot.caption}
              onClick={closeLightbox}
            >
              <div
                className="portfolio-lightbox-content"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="portfolio-lightbox-header">
                  <div className="portfolio-lightbox-meta">
                    <span className="portfolio-lightbox-caption">
                      {activeShot.caption}
                    </span>
                    <span className="portfolio-lightbox-counter">
                      {activeIndex + 1} / {count}
                    </span>
                  </div>
                  <Button
                    ref={closeButtonRef}
                    type="button"
                    variant="secondary"
                    size="icon-xs"
                    className="portfolio-lightbox-close"
                    onClick={closeLightbox}
                    aria-label="Close screenshot preview"
                  >
                    <XIcon aria-hidden="true" className="size-4" />
                  </Button>
                </div>

                <div className="portfolio-lightbox-body">
                  {count > 1 ? (
                    <Button
                      type="button"
                      variant="secondary"
                      size="icon-sm"
                      className="portfolio-lightbox-nav"
                      onClick={showPrevious}
                      aria-label="Previous screenshot"
                    >
                      <ChevronLeftIcon aria-hidden="true" className="size-4" />
                    </Button>
                  ) : null}

                  <div className="portfolio-lightbox-media">
                    <Image
                      src={activeShot.src}
                      alt={activeShot.alt}
                      width={activeShot.width}
                      height={activeShot.height}
                      sizes="90vw"
                      className="portfolio-lightbox-image"
                      priority
                    />
                  </div>

                  {count > 1 ? (
                    <Button
                      type="button"
                      variant="secondary"
                      size="icon-sm"
                      className="portfolio-lightbox-nav"
                      onClick={showNext}
                      aria-label="Next screenshot"
                    >
                      <ChevronRightIcon aria-hidden="true" className="size-4" />
                    </Button>
                  ) : null}
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
