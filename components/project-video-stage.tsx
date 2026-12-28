"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "lucide-react";

import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";
import type { ProjectDemo } from "@/lib/site-data";

type PlaybackIntent = "auto" | "playing" | "paused";

type PlaybackPolicyInput = {
  intent: PlaybackIntent;
  hasScrolled: boolean;
  inRange: boolean;
  prefersReducedMotion: boolean;
};

function shouldPlayVideo({
  intent,
  hasScrolled,
  inRange,
  prefersReducedMotion,
}: PlaybackPolicyInput): boolean {
  if (!inRange) return false;
  if (intent === "paused") return false;
  if (intent === "playing") return true;
  return hasScrolled && !prefersReducedMotion;
}

export function ProjectVideoStage({ demo }: { demo: ProjectDemo }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const intentRef = useRef<PlaybackIntent>("auto");
  const hasScrolledRef = useRef(false);
  const inRangeRef = useRef(false);
  const prefersReducedMotionRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const syncPlayback = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    if (
      shouldPlayVideo({
        intent: intentRef.current,
        hasScrolled: hasScrolledRef.current,
        inRange: inRangeRef.current,
        prefersReducedMotion: prefersReducedMotionRef.current,
      })
    ) {
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => {
      prefersReducedMotionRef.current = mediaQuery.matches;
      syncPlayback();
    };
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);

    const handleScroll = () => {
      if (window.scrollY <= 0) return;
      hasScrolledRef.current = true;
      window.removeEventListener("scroll", handleScroll);
      syncPlayback();
    };

    hasScrolledRef.current = window.scrollY > 0;
    if (!hasScrolledRef.current) {
      window.addEventListener("scroll", handleScroll, { passive: true });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        inRangeRef.current = entry.isIntersecting;
        syncPlayback();
      },
      { rootMargin: "0px 0px 100% 0px", threshold: 0 },
    );

    observer.observe(container);

    return () => {
      mediaQuery.removeEventListener("change", updatePreference);
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, [syncPlayback]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      intentRef.current = "playing";
      void video.play().catch(() => {});
    } else {
      intentRef.current = "paused";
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
          preload="auto"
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
