"use client";

import { useEffect, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "lucide-react";

import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";
import type { ProjectDemo } from "@/lib/site-data";

export function ProjectVideoStage({ demo }: { demo: ProjectDemo }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const userPausedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          if (!prefersReducedMotion && !userPausedRef.current) {
            void video.play().catch(() => {});
          }
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      userPausedRef.current = false;
      void video.play().catch(() => {});
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  };

  return (
    <div
      ref={containerRef}
      data-slot="project-video-stage"
      data-state={isPlaying ? "playing" : "paused"}
      className="portfolio-showcase-video-frame"
    >
      <AspectRatio ratio={demo.width / demo.height}>
        <video
          ref={videoRef}
          src={demo.src}
          poster={demo.poster}
          width={demo.width}
          height={demo.height}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={demo.label}
          className="portfolio-showcase-video"
          onClick={togglePlayback}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onTimeUpdate={(event) => {
            const el = event.currentTarget;
            if (el.duration > 0) {
              setProgress(el.currentTime / el.duration);
            }
          }}
        />
      </AspectRatio>

      <Button
        type="button"
        variant="secondary"
        size="xs"
        className="portfolio-showcase-video-toggle"
        aria-label={isPlaying ? "Pause product demo" : "Play product demo"}
        aria-pressed={isPlaying}
        onClick={togglePlayback}
      >
        {isPlaying ? (
          <PauseIcon aria-hidden="true" data-icon="inline-start" />
        ) : (
          <PlayIcon aria-hidden="true" data-icon="inline-start" />
        )}
        <span>{isPlaying ? "Pause" : "Play demo"}</span>
      </Button>

      <div className="portfolio-showcase-video-progress" aria-hidden="true">
        <span
          className="portfolio-showcase-video-progress-bar"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </div>
  );
}
