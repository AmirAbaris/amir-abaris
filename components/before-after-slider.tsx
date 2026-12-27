"use client";

import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import Image from "next/image";
import { ChevronsLeftRightIcon } from "lucide-react";

type PresetLabels = {
  before: string;
  split: string;
  after: string;
};

type BeforeAfterSliderProps = {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  beforeLabel: string;
  afterLabel: string;
  width: number;
  height: number;
  initialPosition?: number;
  ariaLabel: string;
  presetLabels: PresetLabels;
  hintText: string;
};

function clampPercent(value: number) {
  return Math.max(0, Math.min(100, value));
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  beforeLabel,
  afterLabel,
  width,
  height,
  initialPosition = 50,
  ariaLabel,
  presetLabels,
  hintText,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(() => clampPercent(initialPosition));
  const [isDragging, setIsDragging] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    if (rect.width <= 0) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(clampPercent(next));
  }, []);

  const handlePointerDown = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      setIsDragging(true);
      updateFromClientX(event.clientX);
    },
    [updateFromClientX],
  );

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (!isDragging) return;
      updateFromClientX(event.clientX);
    },
    [isDragging, updateFromClientX],
  );

  const endDrag = useCallback((event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setIsDragging(false);
  }, []);

  const handleKeyDown = useCallback((event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 1 : 5;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setPosition((current) => clampPercent(current - step));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setPosition((current) => clampPercent(current + step));
    } else if (event.key === "Home") {
      event.preventDefault();
      setPosition(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setPosition(100);
    }
  }, []);

  const roundedPosition = Math.round(position);

  const presets = [
    { key: "before", label: presetLabels.before, value: 100 },
    { key: "split", label: presetLabels.split, value: 50 },
    { key: "after", label: presetLabels.after, value: 0 },
  ] as const;

  return (
    <div className="portfolio-compare">
      <div
        ref={frameRef}
        dir="ltr"
        data-dragging={isDragging ? "true" : undefined}
        className="portfolio-compare-frame"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <Image
          src={afterSrc}
          alt={afterAlt}
          width={width}
          height={height}
          sizes="(max-width: 696px) 100vw, 696px"
          draggable={false}
          className="pointer-events-none block h-auto w-full select-none"
        />

        <div
          className="portfolio-compare-before-layer"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={beforeSrc}
            alt={beforeAlt}
            width={width}
            height={height}
            sizes="(max-width: 696px) 100vw, 696px"
            draggable={false}
            className="pointer-events-none block h-full w-full select-none object-cover"
          />
        </div>

        <span
          className="portfolio-compare-pill portfolio-compare-pill-before"
          data-hidden={position < 18 ? "true" : undefined}
          aria-hidden="true"
        >
          {beforeLabel}
        </span>

        <span
          className="portfolio-compare-pill portfolio-compare-pill-after"
          data-hidden={position > 82 ? "true" : undefined}
          aria-hidden="true"
        >
          {afterLabel}
        </span>

        <div className="portfolio-compare-divider" style={{ left: `${position}%` }}>
          <div
            role="slider"
            tabIndex={0}
            aria-label={ariaLabel}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={roundedPosition}
            aria-valuetext={`${roundedPosition}%`}
            className="portfolio-compare-handle"
            onKeyDown={handleKeyDown}
          >
            <ChevronsLeftRightIcon aria-hidden="true" className="size-3.5" />
          </div>
        </div>
      </div>

      <div className="portfolio-compare-controls">
        <div className="portfolio-compare-presets" role="group" aria-label={ariaLabel}>
          {presets.map((preset) => (
            <button
              key={preset.key}
              type="button"
              aria-pressed={roundedPosition === preset.value}
              className="portfolio-compare-preset-btn"
              onClick={() => setPosition(preset.value)}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="portfolio-compare-meta">
          <span className="portfolio-compare-hint">{hintText}</span>
          <span className="portfolio-compare-readout" dir="ltr">
            {roundedPosition}%
          </span>
        </div>
      </div>
    </div>
  );
}
