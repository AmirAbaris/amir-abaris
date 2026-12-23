"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, Check, Copy, Pause, Play, RotateCcw, RotateCw, Send } from "lucide-react";

type MotionVars = CSSProperties & Record<`--${string}`, string | number>;

type WrapMode = "balance" | "pretty" | "balance-pretty";
type RadiusField = "outer" | "inner" | "padding";
type IconMorphMode = "none" | "opacity" | "blur-scale";
type IconSnippetLang = "css" | "motion";
type SurfaceTone = "light" | "dark";
type CounterStatus = "running" | "paused";
type PanelSpeed = "normal" | "slow";
type StaggerMode = "block" | "sections" | "individual";
type EdgeStyle = "solid" | "shadow";
type ShadowSurfaceId = "neutral" | "tinted" | "gradient";

type WrapModePreset = {
  id: WrapMode;
  label: string;
  titleWrap: "balance" | "pretty";
  descWrap: "balance" | "pretty";
  defaultWidth: number;
  guideCaption: string;
};

type RadiusState = {
  outer: number;
  inner: number;
  padding: number;
};

type RotationState = {
  fromDeg: number;
  toDeg: number;
  run: number;
};

type PanelMotionState = {
  open: boolean;
  hasInteracted: boolean;
  run: number;
};

type SheetMotionState = {
  expanded: boolean;
  hasInteracted: boolean;
  run: number;
};

type SwitchMotionState = {
  checked: boolean;
  hasInteracted: boolean;
  run: number;
};

type IconMorphPreset = {
  id: IconMorphMode;
  label: string;
  spec: string;
  note: string;
  transition: string;
  hiddenTransform: string;
  hiddenFilter: string;
  snippets: Record<IconSnippetLang, string>;
};

type StaggerPreset = {
  id: StaggerMode;
  label: string;
  note: string;
};

type ShadowSurfacePreset = {
  id: ShadowSurfaceId;
  label: string;
  stageClass: string;
  stageStyle?: CSSProperties;
  note: string;
};

type CraftRule = {
  term: string;
  spec: string;
};

const wrapModePresets: WrapModePreset[] = [
  {
    id: "balance",
    label: "Balance",
    titleWrap: "balance",
    descWrap: "balance",
    defaultWidth: 220,
    guideCaption: "even line lengths",
  },
  {
    id: "pretty",
    label: "Pretty",
    titleWrap: "pretty",
    descWrap: "pretty",
    defaultWidth: 215,
    guideCaption: "no orphan word",
  },
  {
    id: "balance-pretty",
    label: "Balance + Pretty",
    titleWrap: "balance",
    descWrap: "pretty",
    defaultWidth: 260,
    guideCaption: "balanced title · pretty body",
  },
];

const iconMorphPresets: IconMorphPreset[] = [
  {
    id: "none",
    label: "None",
    spec: "0ms instant swap",
    note: "Abrupt cut between glyphs feels mechanical and harsh.",
    transition: "none",
    hiddenTransform: "scale(1)",
    hiddenFilter: "blur(0px)",
    snippets: {
      css: `.icon { transition: none; }\n.icon[data-hidden="true"] { opacity: 0; }`,
      motion: `<AnimatePresence mode="wait">\n  <motion.span key={copied ? "check" : "copy"}>{icon}</motion.span>\n</AnimatePresence>`,
    },
  },
  {
    id: "opacity",
    label: "Opacity",
    spec: "opacity 200ms ease",
    note: "Softer than a hard cut, but the two icons still feel unrelated.",
    transition: "opacity 200ms ease",
    hiddenTransform: "scale(1)",
    hiddenFilter: "blur(0px)",
    snippets: {
      css: `.icon { transition: opacity 200ms ease; }\n.icon[data-hidden="true"] { opacity: 0; }`,
      motion: `<motion.span\n  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}\n  transition={{ duration: 0.2 }}\n/>`,
    },
  },
  {
    id: "blur-scale",
    label: "Opacity + Scale + Blur",
    spec: "opacity + scale(0.65) + blur(4px) · 240ms",
    note: "Softening edges and shrinking the outgoing icon blends both into one continuous morph.",
    transition:
      "opacity 240ms var(--ease-out), transform 240ms var(--ease-out), filter 240ms var(--ease-out)",
    hiddenTransform: "scale(0.65)",
    hiddenFilter: "blur(4px)",
    snippets: {
      css: `.icon { transition: opacity 240ms var(--ease-out), transform 240ms var(--ease-out), filter 240ms var(--ease-out); }\n.icon[data-hidden="true"] { opacity: 0; transform: scale(0.65); filter: blur(4px); }`,
      motion: `<motion.span\n  initial={{ opacity: 0, scale: 0.65, filter: "blur(4px)" }}\n  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}\n  exit={{ opacity: 0, scale: 0.65, filter: "blur(4px)" }}\n  transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}\n/>`,
    },
  },
];

const panelSpeedConfig: Record<PanelSpeed, { label: string; durationMs: number }> = {
  normal: { label: "Fast 1×", durationMs: 280 },
  slow: { label: "Slow 0.35×", durationMs: 800 },
};

const staggerHeadingWords = ["Faster", "builds", "with", "zero", "config", "drift"];

const staggerPresets: StaggerPreset[] = [
  {
    id: "block",
    label: "Block",
    note: "Everything arrives as one heavy slab at delay 0ms.",
  },
  {
    id: "sections",
    label: "Sections",
    note: "Heading group enters first, then body and actions follow 120ms later.",
  },
  {
    id: "individual",
    label: "Individual",
    note: "Each heading word, body block, and button cascades 60ms apart with translateY(10px) + blur(4px).",
  },
];

const shadowSurfacePresets: ShadowSurfacePreset[] = [
  {
    id: "neutral",
    label: "Neutral",
    stageClass: "bg-muted",
    note: "On neutral surfaces, a translucent ring stays crisp without adding visual weight.",
  },
  {
    id: "tinted",
    label: "Tinted",
    stageClass: "bg-[#e8eef6] dark:bg-[#141c27]",
    note: "Opaque gray borders clash with tinted surfaces; translucent shadows inherit the tint.",
  },
  {
    id: "gradient",
    label: "Gradient",
    stageClass: "",
    stageStyle: {
      background:
        "linear-gradient(135deg, color-mix(in srgb, var(--foreground) 8%, var(--background)) 0%, color-mix(in srgb, var(--ring) 16%, var(--background)) 55%, color-mix(in srgb, var(--foreground) 12%, var(--background)) 100%)",
    },
    note: "Across a gradient, a fixed border looks uneven while a layered shadow adapts at every edge.",
  },
];

const craftRules: CraftRule[] = [
  {
    term: "Text wrapping",
    spec: "text-wrap: balance on headings · text-wrap: pretty on body copy to prevent orphan words.",
  },
  {
    term: "Concentric radii",
    spec: "outerRadius = innerRadius + padding so nested corners share the same center point.",
  },
  {
    term: "Icon morph",
    spec: "Crossfade icons with opacity + scale(0.65) + blur(4px) over 220–260ms ease-out.",
  },
  {
    term: "Text rendering",
    spec: "Apply antialiased (-webkit-font-smoothing: antialiased) on <body> for even stroke weight.",
  },
  {
    term: "Tabular numbers",
    spec: "Use font-variant-numeric: tabular-nums on timers, counters, prices, and table columns.",
  },
  {
    term: "Interruptibility",
    spec: "Prefer CSS transitions over keyframes for user-driven state changes so motion redirects mid-flight.",
  },
  {
    term: "Staggered enter",
    spec: "Split hero/card reveals into tiers with 50–80ms --stagger offsets, translateY, and light blur.",
  },
  {
    term: "Subtle exits",
    spec: "Exit overlays ~60–65% of travel while fading opacity + slight blur instead of sliding 100% away.",
  },
  {
    term: "Optical balance",
    spec: "Trim padding beside trailing icons (e.g. 24px / 20px) and nudge play triangles +2px right.",
  },
  {
    term: "Layered shadows",
    spec: "Replace opaque 1px borders with a 3-layer translucent shadow ring that adapts to any surface.",
  },
  {
    term: "Inset outline",
    spec: "Add outline: 1px solid rgba(...) with outline-offset: -1px on photos so bright edges never bleed.",
  },
];

const toggleButtonBase =
  "border px-2.5 py-1.5 font-mono text-[11px] leading-[1.2] tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function getToggleClass(active: boolean) {
  return active
    ? `${toggleButtonBase} border-[var(--border-strong)] bg-foreground text-background`
    : `${toggleButtonBase} border-border bg-card text-muted-foreground hover:border-[var(--border-strong)] hover:text-foreground`;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function updateConcentricRadius(
  prev: RadiusState,
  field: RadiusField,
  rawValue: number,
): RadiusState {
  if (field === "inner") {
    const inner = clamp(rawValue, 2, 40);
    return { inner, padding: prev.padding, outer: inner + prev.padding };
  }
  if (field === "padding") {
    const padding = clamp(rawValue, 2, 24);
    return { inner: prev.inner, padding, outer: prev.inner + padding };
  }
  const outer = clamp(rawValue, 4, 64);
  const candidateInner = outer - prev.padding;
  if (candidateInner < 2) {
    return { outer, inner: 2, padding: outer - 2 };
  }
  if (candidateInner > 40) {
    return { outer, inner: 40, padding: outer - 40 };
  }
  return { outer, inner: candidateInner, padding: prev.padding };
}

function formatCounter(ticks: number): string {
  const totalSeconds = Math.floor(ticks / 100);
  const minutes = Math.floor(totalSeconds / 60) % 60;
  const seconds = totalSeconds % 60;
  const hundredths = ticks % 100;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${String(hundredths).padStart(2, "0")}`;
}

export function InterfaceDetailsSection() {
  // 1. Text wrapping
  const [wrapMode, setWrapMode] = useState<WrapMode>("balance-pretty");
  const [wrapWidth, setWrapWidth] = useState(260);
  const [showWrapGuides, setShowWrapGuides] = useState(true);

  // 2. Concentric border radius
  const [radiusState, setRadiusState] = useState<RadiusState>({
    outer: 24,
    inner: 12,
    padding: 12,
  });
  const [showRadiusValues, setShowRadiusValues] = useState(true);

  // 3. Contextual icon morph
  const [iconMorphMode, setIconMorphMode] = useState<IconMorphMode>("blur-scale");
  const [iconSnippetLang, setIconSnippetLang] = useState<IconSnippetLang>("css");
  const [isCopied, setIsCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // 4. Crisp text rendering
  const [renderSurface, setRenderSurface] = useState<SurfaceTone>("light");

  // 5. Tabular numbers
  const [counterStatus, setCounterStatus] = useState<CounterStatus>("running");
  const [counterTicks, setCounterTicks] = useState(11108);

  // 6. Interruptible animations
  const [rotation, setRotation] = useState<RotationState>({ fromDeg: 0, toDeg: 0, run: 0 });
  const [panelMotion, setPanelMotion] = useState<PanelMotionState>({
    open: true,
    hasInteracted: false,
    run: 0,
  });
  const [panelSpeed, setPanelSpeed] = useState<PanelSpeed>("slow");
  const [sheetMotion, setSheetMotion] = useState<SheetMotionState>({
    expanded: false,
    hasInteracted: false,
    run: 0,
  });
  const [switchMotion, setSwitchMotion] = useState<SwitchMotionState>({
    checked: false,
    hasInteracted: false,
    run: 0,
  });

  // 7. Split and stagger
  const [staggerMode, setStaggerMode] = useState<StaggerMode>("individual");
  const [staggerReplayKey, setStaggerReplayKey] = useState(0);

  // 8. Subtle exit animations
  const [exitPanelVisible, setExitPanelVisible] = useState(true);

  // 9. Optical vs geometric alignment
  const [showPaddingGuides, setShowPaddingGuides] = useState(true);
  const [isMediaPlaying, setIsMediaPlaying] = useState(false);
  const [showPlayMargin, setShowPlayMargin] = useState(true);
  const [showSquareMargin, setShowSquareMargin] = useState(true);

  // 10. Shadows instead of borders
  const [edgeStyle, setEdgeStyle] = useState<EdgeStyle>("shadow");
  const [shadowSurfaceId, setShadowSurfaceId] = useState<ShadowSurfaceId>("tinted");
  const [cardHovered, setCardHovered] = useState(false);

  // 11. Inset outline on images
  const [insetOutlineEnabled, setInsetOutlineEnabled] = useState(true);
  const [imageBackdrop, setImageBackdrop] = useState<SurfaceTone>("light");
  const [designSystemOutlineEnabled, setDesignSystemOutlineEnabled] = useState(true);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (counterStatus !== "running") return;
    const id = setInterval(() => {
      setCounterTicks((prev) => (prev + 17) % 359999);
    }, 75);
    return () => clearInterval(id);
  }, [counterStatus]);

  const activeWrapPreset =
    wrapModePresets.find((preset) => preset.id === wrapMode) ?? wrapModePresets[2];
  const activeMorph =
    iconMorphPresets.find((preset) => preset.id === iconMorphMode) ?? iconMorphPresets[2];
  const activeStagger =
    staggerPresets.find((preset) => preset.id === staggerMode) ?? staggerPresets[2];
  const activeSurface =
    shadowSurfacePresets.find((preset) => preset.id === shadowSurfaceId) ??
    shadowSurfacePresets[1];
  const activePanelSpeed = panelSpeedConfig[panelSpeed];

  const handleSelectWrapMode = (preset: WrapModePreset) => {
    setWrapMode(preset.id);
    setWrapWidth(preset.defaultWidth);
  };

  const handleRadiusChange = (field: RadiusField, value: number) => {
    setRadiusState((prev) => updateConcentricRadius(prev, field, value));
  };

  const handleCopyToggle = () => {
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
    setIsCopied((prev) => {
      const next = !prev;
      if (next) {
        copyTimerRef.current = setTimeout(() => {
          setIsCopied(false);
          copyTimerRef.current = null;
        }, 1800);
      }
      return next;
    });
  };

  const handleRotate90 = () => {
    setRotation((prev) => ({
      fromDeg: prev.toDeg,
      toDeg: prev.toDeg + 90,
      run: prev.run + 1,
    }));
  };

  const handleTogglePanel = () => {
    setPanelMotion((prev) => ({
      open: !prev.open,
      hasInteracted: true,
      run: prev.run + 1,
    }));
  };

  const handleToggleSheet = () => {
    setSheetMotion((prev) => ({
      expanded: !prev.expanded,
      hasInteracted: true,
      run: prev.run + 1,
    }));
  };

  const handleToggleSwitch = () => {
    setSwitchMotion((prev) => ({
      checked: !prev.checked,
      hasInteracted: true,
      run: prev.run + 1,
    }));
  };

  const handleSelectStagger = (mode: StaggerMode) => {
    setStaggerMode(mode);
    setStaggerReplayKey((k) => k + 1);
  };

  const counterReadout = formatCounter(counterTicks);
  const metricReadout = `${((counterTicks % 9000) + 1000).toLocaleString("en-US")} ms`;

  const shadowCardBoxShadow =
    edgeStyle === "shadow"
      ? cardHovered
        ? "0 0 0 1px color-mix(in srgb, var(--foreground) 16%, transparent), 0 4px 10px -2px rgba(0, 0, 0, 0.14), 0 12px 24px -6px rgba(0, 0, 0, 0.12)"
        : "0 0 0 1px color-mix(in srgb, var(--foreground) 11%, transparent), 0 1px 2px -1px rgba(0, 0, 0, 0.10), 0 3px 8px 0 rgba(0, 0, 0, 0.08)"
      : "none";

  return (
    <div>
      {/* 1. Text wrapping */}
      <section className="portfolio-note-block" aria-labelledby="detail-text-wrap">
        <div className="portfolio-note-block-heading-row">
          <h2 id="detail-text-wrap" className="portfolio-note-block-heading text-balance">
            1. Text wrapping: balance and pretty
          </h2>
          <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
            width: {wrapWidth}px
          </span>
        </div>
        <p className="portfolio-note-prose">
          Default wrapping fills the first line greedily and leaves awkward one-word orphans at the end. Pair <code>text-wrap: balance</code> on headings with <code>text-wrap: pretty</code> on short descriptions so every block sits with even visual weight.
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Text wrap comparison preset">
            {wrapModePresets.map((preset) => (
              <button
                key={preset.id}
                type="button"
                aria-pressed={preset.id === wrapMode}
                onClick={() => handleSelectWrapMode(preset)}
                className={getToggleClass(preset.id === wrapMode)}
              >
                {preset.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-pressed={showWrapGuides}
            onClick={() => setShowWrapGuides((v) => !v)}
            className={getToggleClass(showWrapGuides)}
          >
            {showWrapGuides ? "Hide guides" : "Show guides"}
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border border-border bg-card px-3.5 py-2.5">
          <label
            htmlFor="wrap-width-slider"
            className="flex flex-1 min-w-[200px] items-center gap-3 font-mono text-[11px] text-foreground tabular-nums"
          >
            <span className="shrink-0 text-muted-foreground">Width</span>
            <input
              id="wrap-width-slider"
              type="range"
              min={140}
              max={300}
              value={wrapWidth}
              onChange={(e) => setWrapWidth(Number(e.target.value))}
              className="w-full accent-foreground"
            />
            <span className="w-11 shrink-0 text-right">{wrapWidth}px</span>
          </label>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col border border-border bg-card">
            <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-dashed border-border bg-background px-3.5 py-2 font-mono text-[10px]">
              <span className="text-[11px] text-foreground">Default</span>
              <div className="flex flex-wrap gap-1">
                <span className="border border-border bg-card px-1.5 py-0.5 text-muted-foreground">
                  title: wrap
                </span>
                <span className="border border-border bg-card px-1.5 py-0.5 text-muted-foreground">
                  desc: wrap
                </span>
              </div>
            </div>
            <div className="flex flex-1 items-center justify-center overflow-x-auto p-4">
              <div
                className={
                  showWrapGuides
                    ? "relative border-x border-dashed border-foreground/45 bg-muted/40 px-2.5 py-2"
                    : "px-1 py-1"
                }
                style={{ width: `${wrapWidth}px`, maxWidth: "100%" }}
              >
                {showWrapGuides ? (
                  <div className="mb-1.5 font-mono text-[9px] uppercase tracking-[0.06em] text-muted-foreground tabular-nums">
                    {wrapWidth}px · greedy breaks
                  </div>
                ) : null}
                <h3
                  className="text-[17px] font-semibold leading-[1.25] tracking-[-0.02em] text-foreground"
                  style={{ textWrap: "wrap" }}
                >
                  Ship calmer releases with smaller diffs
                </h3>
                <p
                  className="mt-2 text-[13px] leading-[1.55] text-muted-foreground"
                  style={{ textWrap: "wrap" }}
                >
                  Every layout reads faster when headings break evenly and final lines never leave a lonely word behind.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col border border-[var(--border-strong)] bg-card">
            <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-dashed border-border bg-background px-3.5 py-2 font-mono text-[10px]">
              <span className="text-[11px] text-foreground">{activeWrapPreset.label}</span>
              <div className="flex flex-wrap gap-1">
                <span className="border border-[var(--border-strong)] bg-card px-1.5 py-0.5 text-foreground">
                  title: {activeWrapPreset.titleWrap}
                </span>
                <span className="border border-[var(--border-strong)] bg-card px-1.5 py-0.5 text-foreground">
                  desc: {activeWrapPreset.descWrap}
                </span>
              </div>
            </div>
            <div className="flex flex-1 items-center justify-center overflow-x-auto p-4">
              <div
                className={
                  showWrapGuides
                    ? "relative border-x border-dashed border-foreground/45 bg-muted/40 px-2.5 py-2"
                    : "px-1 py-1"
                }
                style={{ width: `${wrapWidth}px`, maxWidth: "100%" }}
              >
                {showWrapGuides ? (
                  <div className="mb-1.5 font-mono text-[9px] uppercase tracking-[0.06em] text-muted-foreground tabular-nums">
                    {wrapWidth}px · {activeWrapPreset.guideCaption}
                  </div>
                ) : null}
                <h3
                  className="text-[17px] font-semibold leading-[1.25] tracking-[-0.02em] text-foreground"
                  style={{ textWrap: activeWrapPreset.titleWrap }}
                >
                  Ship calmer releases with smaller diffs
                </h3>
                <p
                  className="mt-2 text-[13px] leading-[1.55] text-muted-foreground"
                  style={{ textWrap: activeWrapPreset.descWrap }}
                >
                  Every layout reads faster when headings break evenly and final lines never leave a lonely word behind.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Concentric border radius */}
      <section className="portfolio-note-block" aria-labelledby="detail-concentric-radius">
        <div className="portfolio-note-block-heading-row">
          <h2 id="detail-concentric-radius" className="portfolio-note-block-heading text-balance">
            2. Concentric border radius
          </h2>
          <button
            type="button"
            aria-pressed={showRadiusValues}
            onClick={() => setShowRadiusValues((v) => !v)}
            className={getToggleClass(showRadiusValues)}
          >
            {showRadiusValues ? "Hide values" : "Show values"}
          </button>
        </div>
        <p className="portfolio-note-prose">
          Nested rounded elements look pinched when they share the same radius. Lock the outer radius to <code>inner + padding</code> so both arcs sweep around the exact same center point.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Mismatched */}
          <div className="flex flex-col border border-border bg-card">
            <div className="flex items-center justify-between border-b border-dashed border-border bg-background px-3.5 py-2 font-mono text-[11px] tabular-nums">
              <span className="text-foreground">Mismatched</span>
              <span className="text-muted-foreground">
                outer {radiusState.outer}px · inner {radiusState.outer}px
              </span>
            </div>
            <div className="flex flex-1 items-center justify-center bg-background p-5">
              <div
                className="relative w-full max-w-[232px] border border-border bg-card transition-[border-radius,padding] duration-150"
                style={{
                  borderRadius: `${radiusState.outer}px`,
                  padding: `${radiusState.padding}px`,
                }}
              >
                {showRadiusValues ? (
                  <span className="pointer-events-none absolute -top-2.5 left-3 border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground tabular-nums">
                    outer: {radiusState.outer}px
                  </span>
                ) : null}
                <div
                  className="flex min-h-[104px] flex-col justify-between border border-border bg-muted p-3.5 transition-[border-radius] duration-150"
                  style={{ borderRadius: `${radiusState.outer}px` }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                      Same radius
                    </span>
                    {showRadiusValues ? (
                      <span className="border border-border bg-card px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground tabular-nums">
                        inner: {radiusState.outer}px
                      </span>
                    ) : null}
                  </div>
                  <div className="mt-3 font-mono text-[10px] text-muted-foreground tabular-nums">
                    Pinched diagonal gap
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Concentric */}
          <div className="flex flex-col border border-[var(--border-strong)] bg-card">
            <div className="flex items-center justify-between border-b border-dashed border-border bg-background px-3.5 py-2 font-mono text-[11px] tabular-nums">
              <span className="text-foreground">Concentric</span>
              <span className="text-muted-foreground">
                {radiusState.inner} + {radiusState.padding} = {radiusState.outer}px
              </span>
            </div>
            <div className="flex flex-1 items-center justify-center bg-background p-5">
              <div
                className="relative w-full max-w-[232px] border border-[var(--border-strong)] bg-card transition-[border-radius,padding] duration-150"
                style={{
                  borderRadius: `${radiusState.outer}px`,
                  padding: `${radiusState.padding}px`,
                }}
              >
                {showRadiusValues ? (
                  <span className="pointer-events-none absolute -top-2.5 left-3 border border-[var(--border-strong)] bg-background px-1.5 py-0.5 font-mono text-[10px] text-foreground tabular-nums">
                    outer: {radiusState.outer}px
                  </span>
                ) : null}
                <div
                  className="flex min-h-[104px] flex-col justify-between border border-border bg-muted p-3.5 transition-[border-radius] duration-150"
                  style={{ borderRadius: `${radiusState.inner}px` }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                      Shared center
                    </span>
                    {showRadiusValues ? (
                      <span className="border border-border bg-card px-1.5 py-0.5 font-mono text-[10px] text-foreground tabular-nums">
                        inner: {radiusState.inner}px
                      </span>
                    ) : null}
                  </div>
                  <div className="mt-3 font-mono text-[10px] text-foreground tabular-nums">
                    Uniform {radiusState.padding}px gap around every arc
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 coupled sliders */}
        <div className="mt-3 grid grid-cols-1 gap-4 border border-border bg-card p-4 sm:grid-cols-3">
          <div>
            <div className="mb-1 flex items-center justify-between font-mono text-[11px] tabular-nums">
              <label htmlFor="outer-radius-slider" className="text-foreground">
                Outer radius
              </label>
              <span className="text-muted-foreground">{radiusState.outer}px</span>
            </div>
            <input
              id="outer-radius-slider"
              type="range"
              min={4}
              max={64}
              value={radiusState.outer}
              onChange={(e) => handleRadiusChange("outer", Number(e.target.value))}
              className="w-full accent-foreground"
            />
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between font-mono text-[11px] tabular-nums">
              <label htmlFor="inner-radius-slider" className="text-foreground">
                Inner radius
              </label>
              <span className="text-muted-foreground">{radiusState.inner}px</span>
            </div>
            <input
              id="inner-radius-slider"
              type="range"
              min={2}
              max={40}
              value={radiusState.inner}
              onChange={(e) => handleRadiusChange("inner", Number(e.target.value))}
              className="w-full accent-foreground"
            />
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between font-mono text-[11px] tabular-nums">
              <label htmlFor="radius-padding-slider" className="text-foreground">
                Padding
              </label>
              <span className="text-muted-foreground">{radiusState.padding}px</span>
            </div>
            <input
              id="radius-padding-slider"
              type="range"
              min={2}
              max={24}
              value={radiusState.padding}
              onChange={(e) => handleRadiusChange("padding", Number(e.target.value))}
              className="w-full accent-foreground"
            />
          </div>
        </div>
      </section>

      {/* 3. Contextual icon morph */}
      <section className="portfolio-note-block" aria-labelledby="detail-icon-morph">
        <div className="portfolio-note-block-heading-row">
          <h2 id="detail-icon-morph" className="portfolio-note-block-heading text-balance">
            3. Contextual icon morph
          </h2>
          <span className="font-mono text-[11px] text-muted-foreground">
            {activeMorph.spec}
          </span>
        </div>
        <p className="portfolio-note-prose">
          When a button swaps icons on click—like Copy to Check—an instant cut feels abrupt. Layering <code>opacity</code>, <code>scale</code>, and a brief <code>blur</code> tricks the eye into seeing one icon reshape into the next.
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Icon transition mode">
          {iconMorphPresets.map((preset) => (
            <button
              key={preset.id}
              type="button"
              aria-pressed={preset.id === iconMorphMode}
              onClick={() => setIconMorphMode(preset.id)}
              className={getToggleClass(preset.id === iconMorphMode)}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="mt-3 border border-border bg-card p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={handleCopyToggle}
                className="inline-flex h-10 items-center gap-2.5 border border-[var(--border-strong)] bg-background px-4 font-mono text-[12px] text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:translate-y-px"
              >
                <span className="relative inline-flex size-4 items-center justify-center" aria-hidden="true">
                  <Copy
                    className="absolute size-3.5"
                    style={{
                      transition: activeMorph.transition,
                      opacity: isCopied ? 0 : 1,
                      transform: isCopied ? activeMorph.hiddenTransform : "scale(1)",
                      filter: isCopied ? activeMorph.hiddenFilter : "blur(0px)",
                    }}
                  />
                  <Check
                    className="absolute size-3.5"
                    style={{
                      transition: activeMorph.transition,
                      opacity: isCopied ? 1 : 0,
                      transform: isCopied ? "scale(1)" : activeMorph.hiddenTransform,
                      filter: isCopied ? "blur(0px)" : activeMorph.hiddenFilter,
                    }}
                  />
                </span>
                <span>{isCopied ? "Copied token" : "Copy token"}</span>
              </button>

              {/* 2x magnified glyph stage so the blur + scale morph is unmistakable */}
              <div
                className="flex size-12 items-center justify-center border border-dashed border-border bg-background text-foreground"
                aria-hidden="true"
                title="2× glyph preview"
              >
                <span className="relative inline-flex size-6 items-center justify-center">
                  <Copy
                    className="absolute size-5"
                    style={{
                      transition: activeMorph.transition,
                      opacity: isCopied ? 0 : 1,
                      transform: isCopied ? activeMorph.hiddenTransform : "scale(1)",
                      filter: isCopied ? activeMorph.hiddenFilter : "blur(0px)",
                    }}
                  />
                  <Check
                    className="absolute size-5"
                    style={{
                      transition: activeMorph.transition,
                      opacity: isCopied ? 1 : 0,
                      transform: isCopied ? "scale(1)" : activeMorph.hiddenTransform,
                      filter: isCopied ? "blur(0px)" : activeMorph.hiddenFilter,
                    }}
                  />
                </span>
              </div>
            </div>

            <span className="font-mono text-[11px] text-muted-foreground">
              Click repeatedly to compare
            </span>
          </div>

          <p className="mt-4 border-t border-dashed border-border pt-3 font-mono text-[11px] leading-[1.45] text-muted-foreground">
            {activeMorph.note}
          </p>

          {/* Compact CSS / Motion snippet toggle */}
          <div className="mt-3 border border-border bg-background">
            <div className="flex items-center justify-between border-b border-dashed border-border px-3 py-1.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                Snippet · {activeMorph.label}
              </span>
              <div className="inline-flex gap-1" role="group" aria-label="Icon morph snippet language">
                {(["css", "motion"] as const).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    aria-pressed={iconSnippetLang === lang}
                    onClick={() => setIconSnippetLang(lang)}
                    className={`border px-2 py-0.5 font-mono text-[10px] leading-[1.2] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                      iconSnippetLang === lang
                        ? "border-[var(--border-strong)] bg-foreground text-background"
                        : "border-border bg-card text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {lang === "css" ? "CSS" : "Motion"}
                  </button>
                ))}
              </div>
            </div>
            <pre className="overflow-x-auto px-3 py-2.5 font-mono text-[11px] leading-[1.5] text-foreground">
              <code>{activeMorph.snippets[iconSnippetLang]}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* 4. Crisp text rendering */}
      <section className="portfolio-note-block" aria-labelledby="detail-font-smoothing">
        <div className="portfolio-note-block-heading-row">
          <h2 id="detail-font-smoothing" className="portfolio-note-block-heading text-balance">
            4. Crisp text rendering
          </h2>
          <div className="inline-flex gap-1.5" role="group" aria-label="Preview surface">
            <button
              type="button"
              aria-pressed={renderSurface === "light"}
              onClick={() => setRenderSurface("light")}
              className={getToggleClass(renderSurface === "light")}
            >
              Light surface
            </button>
            <button
              type="button"
              aria-pressed={renderSurface === "dark"}
              onClick={() => setRenderSurface("dark")}
              className={getToggleClass(renderSurface === "dark")}
            >
              Dark surface
            </button>
          </div>
        </div>
        <p className="portfolio-note-prose">
          Browser subpixel rendering can make light-on-dark type look bloated and uneven on macOS displays. Enabling grayscale antialiasing on the root body keeps letterforms closer to the designer&rsquo;s intended stroke weight.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[
            {
              title: "Subpixel (default)",
              cssClass: "subpixel-antialiased",
              prop: "-webkit-font-smoothing: auto",
              emphasis: false,
            },
            {
              title: "Antialiased",
              cssClass: "antialiased",
              prop: "-webkit-font-smoothing: antialiased",
              emphasis: true,
            },
          ].map((specimen) => (
            <div
              key={specimen.title}
              className={`flex flex-col border ${
                specimen.emphasis ? "border-[var(--border-strong)]" : "border-border"
              } bg-card`}
            >
              <div className="flex items-center justify-between border-b border-dashed border-border bg-background px-3.5 py-2 font-mono text-[11px]">
                <span className="text-foreground">{specimen.title}</span>
                <span className="text-muted-foreground">{specimen.cssClass}</span>
              </div>
              <div
                className={`flex-1 p-5 ${specimen.cssClass}`}
                style={{
                  backgroundColor: renderSurface === "dark" ? "#0b0b0b" : "#ffffff",
                  color: renderSurface === "dark" ? "#f2f2f2" : "#111111",
                }}
              >
                <div className="text-[22px] font-semibold leading-[1.2] tracking-[-0.025em]">
                  Quiet precision in type
                </div>
                <p
                  className="mt-2 text-[14px] leading-[1.55]"
                  style={{
                    color: renderSurface === "dark" ? "#b3b3b3" : "#525252",
                  }}
                >
                  Notice stem thickness on curved glyphs like a, e, g, and s—especially light text on dark backgrounds.
                </p>
                <div
                  className="mt-3 font-mono text-[11px]"
                  style={{
                    color: renderSurface === "dark" ? "#888888" : "#666666",
                  }}
                >
                  {specimen.prop}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border border-border bg-card px-3.5 py-2.5 font-mono text-[11px]">
          <span className="text-muted-foreground">Root layout</span>
          <code className="text-foreground">&lt;body className=&quot;antialiased&quot;&gt;</code>
        </div>
      </section>

      {/* 5. Tabular numbers */}
      <section className="portfolio-note-block" aria-labelledby="detail-tabular-nums">
        <div className="portfolio-note-block-heading-row">
          <h2 id="detail-tabular-nums" className="portfolio-note-block-heading text-balance">
            5. Tabular numbers
          </h2>
          <div className="inline-flex gap-1.5">
            <button
              type="button"
              aria-pressed={counterStatus === "running"}
              onClick={() =>
                setCounterStatus((s) => (s === "running" ? "paused" : "running"))
              }
              className={getToggleClass(counterStatus === "running")}
            >
              <span className="inline-flex items-center gap-1.5">
                {counterStatus === "running" ? (
                  <>
                    <Pause className="size-3" aria-hidden="true" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="size-3" aria-hidden="true" />
                    Play
                  </>
                )}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setCounterTicks(11108)}
              className={getToggleClass(false)}
            >
              <span className="inline-flex items-center gap-1.5">
                <RotateCcw className="size-3" aria-hidden="true" />
                Reset
              </span>
            </button>
          </div>
        </div>
        <p className="portfolio-note-prose">
          Proportional digits vary in width—a narrow <code>1</code> takes far less horizontal room than an <code>8</code>. In live counters, timers, or price tables, that causes distracting horizontal jitter. <code>tabular-nums</code> locks every digit into an equal-width cell.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[
            {
              title: "Proportional figures",
              badge: "proportional-nums",
              numericClass: "proportional-nums",
              note: "Watch the right edge and colons shift horizontally as narrow 1s and wide 8s cycle past.",
              emphasis: false,
            },
            {
              title: "Tabular figures",
              badge: "tabular-nums",
              numericClass: "tabular-nums",
              note: "Every digit occupies the same advance width, keeping the right guide completely still.",
              emphasis: true,
            },
          ].map((panel) => (
            <div
              key={panel.title}
              className={`flex flex-col border ${
                panel.emphasis ? "border-[var(--border-strong)]" : "border-border"
              } bg-card`}
            >
              <div className="flex items-center justify-between border-b border-dashed border-border bg-background px-3.5 py-2 font-mono text-[11px]">
                <span className="text-foreground">{panel.title}</span>
                <span className="text-muted-foreground">{panel.badge}</span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-4">
                <div className="relative overflow-hidden border border-dashed border-border bg-background px-4 py-4">
                  {/* Vertical dashed alignment guides */}
                  <div
                    className="pointer-events-none absolute inset-y-0 left-4 border-l border-dashed border-foreground/30"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute inset-y-0 left-[146px] border-l border-dashed border-foreground/30"
                    aria-hidden="true"
                  />
                  <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                    Elapsed · sans-serif
                  </div>
                  <div
                    className={`mt-1 inline-block border-r border-dashed border-foreground/50 pr-2 font-sans text-[30px] font-semibold leading-[1.15] tracking-[-0.02em] text-foreground ${panel.numericClass}`}
                  >
                    {counterReadout}
                  </div>
                  <div className="mt-2 flex items-center justify-between border-t border-dashed border-border pt-2 font-sans text-[13px] text-muted-foreground">
                    <span>Latency</span>
                    <span className={`font-medium text-foreground ${panel.numericClass}`}>
                      {metricReadout}
                    </span>
                  </div>
                </div>
                <p className="mt-3 font-mono text-[11px] leading-[1.45] text-muted-foreground">
                  {panel.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Interruptible animations */}
      <section className="portfolio-note-block" aria-labelledby="detail-interruptible">
        <h2 id="detail-interruptible" className="portfolio-note-block-heading text-balance">
          6. Interruptible animations: transitions over keyframes
        </h2>
        <p className="portfolio-note-prose">
          Real users click faster than animations finish. CSS keyframes run on a fixed timeline—retriggering one mid-flight snaps it back to frame zero. CSS transitions interpolate from wherever the element currently sits.
        </p>

        {/* Demo A: Rotate 90° */}
        <div className="mt-4 border border-border bg-card">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-border bg-background px-3.5 py-2">
            <span className="font-mono text-[11px] text-foreground">
              Demo A · Rapid-click rotation
            </span>
            <button
              type="button"
              onClick={handleRotate90}
              className={getToggleClass(true)}
            >
              <span className="inline-flex items-center gap-1.5">
                <RotateCw className="size-3" aria-hidden="true" />
                Rotate 90° ({rotation.toDeg}°)
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <div className="flex flex-col items-center p-5">
              <div className="mb-4 flex w-full items-center justify-between font-mono text-[11px]">
                <span className="text-foreground">CSS Keyframe</span>
                <span className="text-muted-foreground">Restarts mid-flight</span>
              </div>
              <div className="flex h-28 w-full items-center justify-center border border-dashed border-border bg-background">
                <div
                  key={rotation.run}
                  className="flex size-14 items-center justify-center border-2 border-[var(--border-strong)] bg-card font-pixel text-[11px] text-foreground"
                  style={
                    rotation.run > 0
                      ? ({
                          "--from-deg": `${rotation.fromDeg}deg`,
                          "--to-deg": `${rotation.toDeg}deg`,
                          animation: "note-detail-rotate-90 650ms var(--ease-out) forwards",
                        } as MotionVars)
                      : undefined
                  }
                >
                  ▲
                </div>
              </div>
              <p className="mt-3 w-full font-mono text-[11px] leading-[1.45] text-muted-foreground">
                Click rapidly: each click snaps to the previous target angle and restarts.
              </p>
            </div>

            <div className="flex flex-col items-center p-5">
              <div className="mb-4 flex w-full items-center justify-between font-mono text-[11px]">
                <span className="text-foreground">CSS Transition</span>
                <span className="text-muted-foreground">Redirects smoothly</span>
              </div>
              <div className="flex h-28 w-full items-center justify-center border border-dashed border-border bg-background">
                <div
                  className="flex size-14 items-center justify-center border-2 border-[var(--border-strong)] bg-foreground font-pixel text-[11px] text-background"
                  style={{
                    transform: `rotate(${rotation.toDeg}deg)`,
                    transition: "transform 650ms var(--ease-out)",
                  }}
                >
                  ▲
                </div>
              </div>
              <p className="mt-3 w-full font-mono text-[11px] leading-[1.45] text-muted-foreground">
                Click rapidly: smoothly retargets from the exact in-flight rotation.
              </p>
            </div>
          </div>
        </div>

        {/* Demo B: Collapsible menu dropdown */}
        <div className="mt-4 border border-border bg-card">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-border bg-background px-3.5 py-2">
            <span className="font-mono text-[11px] text-foreground">
              Demo B · Menu dropdown
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              <div className="inline-flex gap-1" role="group" aria-label="Menu animation speed">
                {(["normal", "slow"] as const).map((speed) => (
                  <button
                    key={speed}
                    type="button"
                    aria-pressed={panelSpeed === speed}
                    onClick={() => setPanelSpeed(speed)}
                    className={getToggleClass(panelSpeed === speed)}
                  >
                    {panelSpeedConfig[speed].label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleTogglePanel}
                className={getToggleClass(panelMotion.open)}
              >
                {panelMotion.open ? "Close menu" : "Menu"}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <div className="p-4">
              <div className="mb-3 flex items-center justify-between font-mono text-[11px]">
                <span className="text-foreground">Keyframe menu</span>
                <span className="text-muted-foreground">Snaps on reverse</span>
              </div>
              <div className="relative h-32 overflow-hidden border border-dashed border-border bg-background p-3">
                <div
                  key={panelMotion.run}
                  className="border border-border bg-card p-3"
                  style={
                    panelMotion.hasInteracted
                      ? {
                          animation: `${
                            panelMotion.open
                              ? "note-detail-panel-open"
                              : "note-detail-panel-close"
                          } ${activePanelSpeed.durationMs}ms var(--ease-out) forwards`,
                          pointerEvents: panelMotion.open ? "auto" : "none",
                        }
                      : {
                          opacity: panelMotion.open ? 1 : 0,
                          transform: panelMotion.open
                            ? "translateY(0) scale(1)"
                            : "translateY(-12px) scale(0.97)",
                        }
                  }
                >
                  <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                    Quick actions
                  </div>
                  <div className="mt-2 flex flex-col gap-1 font-mono text-[11px] text-foreground">
                    <span>→ Inspect layout</span>
                    <span>→ Export tokens</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4">
              <div className="mb-3 flex items-center justify-between font-mono text-[11px]">
                <span className="text-foreground">Transition menu</span>
                <span className="text-muted-foreground">Reverses mid-flight</span>
              </div>
              <div className="relative h-32 overflow-hidden border border-dashed border-border bg-background p-3">
                <div
                  className="border border-[var(--border-strong)] bg-card p-3"
                  style={{
                    opacity: panelMotion.open ? 1 : 0,
                    transform: panelMotion.open
                      ? "translateY(0) scale(1)"
                      : "translateY(-12px) scale(0.97)",
                    transition: `opacity ${activePanelSpeed.durationMs}ms var(--ease-out), transform ${activePanelSpeed.durationMs}ms var(--ease-out)`,
                    pointerEvents: panelMotion.open ? "auto" : "none",
                  }}
                >
                  <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                    Quick actions
                  </div>
                  <div className="mt-2 flex flex-col gap-1 font-mono text-[11px] text-foreground">
                    <span>→ Inspect layout</span>
                    <span>→ Export tokens</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Demo C: Interruptible expanding sheet */}
        <div className="mt-4 border border-border bg-card">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-border bg-background px-3.5 py-2">
            <span className="font-mono text-[11px] text-foreground">
              Demo C · Expanding sheet (600ms)
            </span>
            <button
              type="button"
              onClick={handleToggleSheet}
              className={getToggleClass(sheetMotion.expanded)}
            >
              {sheetMotion.expanded ? "Collapse" : "Animate"}
            </button>
          </div>

          <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <div className="p-4">
              <div className="mb-3 flex items-center justify-between font-mono text-[11px]">
                <span className="text-foreground">Keyframe sheet</span>
                <span className="text-muted-foreground">Jumps on interrupt</span>
              </div>
              <div className="flex h-36 items-end justify-center border border-dashed border-border bg-background p-3">
                <div
                  key={sheetMotion.run}
                  className="flex flex-col justify-between overflow-hidden border border-border bg-card px-3.5 py-2.5"
                  style={
                    sheetMotion.hasInteracted
                      ? {
                          animation: `${
                            sheetMotion.expanded
                              ? "note-detail-sheet-expand"
                              : "note-detail-sheet-collapse"
                          } 600ms var(--ease-out) forwards`,
                        }
                      : {
                          width: sheetMotion.expanded ? "100%" : "132px",
                          height: sheetMotion.expanded ? "112px" : "44px",
                          borderRadius: sheetMotion.expanded ? "10px" : "22px",
                        }
                  }
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-foreground">
                    <span className="truncate">Now playing</span>
                    <span className="text-[10px] text-muted-foreground">
                      {sheetMotion.expanded ? "Open" : "Pill"}
                    </span>
                  </div>
                  <div
                    className="font-mono text-[10px] leading-[1.45] text-muted-foreground"
                    style={{ opacity: sheetMotion.expanded ? 1 : 0 }}
                  >
                    Interrupting mid-flight snaps the pill back to its start frame.
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4">
              <div className="mb-3 flex items-center justify-between font-mono text-[11px]">
                <span className="text-foreground">Transition sheet</span>
                <span className="text-muted-foreground">Fluid reversal</span>
              </div>
              <div className="flex h-36 items-end justify-center border border-dashed border-border bg-background p-3">
                <div
                  className="flex flex-col justify-between overflow-hidden border border-[var(--border-strong)] bg-card px-3.5 py-2.5"
                  style={{
                    width: sheetMotion.expanded ? "100%" : "132px",
                    height: sheetMotion.expanded ? "112px" : "44px",
                    borderRadius: sheetMotion.expanded ? "10px" : "22px",
                    transition:
                      "width 600ms var(--ease-out), height 600ms var(--ease-out), border-radius 600ms var(--ease-out)",
                  }}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-foreground">
                    <span className="truncate">Now playing</span>
                    <span className="text-[10px] text-muted-foreground">
                      {sheetMotion.expanded ? "Open" : "Pill"}
                    </span>
                  </div>
                  <div
                    className="font-mono text-[10px] leading-[1.45] text-muted-foreground transition-opacity duration-200"
                    style={{ opacity: sheetMotion.expanded ? 1 : 0 }}
                  >
                    Reverses cleanly from its exact current height and width.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Demo D: Interactive toggle switch */}
        <div className="mt-4 border border-border bg-card">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-border bg-background px-3.5 py-2">
            <span className="font-mono text-[11px] text-foreground">
              Demo D · Interactive toggle switch
            </span>
            <button
              type="button"
              aria-pressed={switchMotion.checked}
              onClick={handleToggleSwitch}
              className={getToggleClass(switchMotion.checked)}
            >
              Toggle ({switchMotion.checked ? "ON" : "OFF"})
            </button>
          </div>

          <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <div className="flex flex-col items-center p-5">
              <div className="mb-4 flex w-full items-center justify-between font-mono text-[11px]">
                <span className="text-foreground">Keyframe switch</span>
                <span className="text-muted-foreground">Fixed timeline</span>
              </div>
              <div className="flex h-20 w-full items-center justify-center border border-dashed border-border bg-background">
                <button
                  type="button"
                  role="switch"
                  aria-checked={switchMotion.checked}
                  aria-label="Keyframe toggle switch"
                  onClick={handleToggleSwitch}
                  className={`relative h-8 w-[60px] border p-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                    switchMotion.checked
                      ? "border-[var(--border-strong)] bg-foreground"
                      : "border-border bg-muted"
                  }`}
                  style={{ borderRadius: "9999px" }}
                >
                  <span
                    key={switchMotion.run}
                    className={`block size-5 ${
                      switchMotion.checked ? "bg-background" : "bg-foreground"
                    }`}
                    style={
                      switchMotion.hasInteracted
                        ? {
                            borderRadius: "9999px",
                            animation: `${
                              switchMotion.checked
                                ? "note-detail-switch-on"
                                : "note-detail-switch-off"
                            } 500ms var(--ease-out) forwards`,
                          }
                        : {
                            borderRadius: "9999px",
                            transform: switchMotion.checked
                              ? "translateX(28px)"
                              : "translateX(0px)",
                          }
                    }
                  />
                </button>
              </div>
            </div>

            <div className="flex flex-col items-center p-5">
              <div className="mb-4 flex w-full items-center justify-between font-mono text-[11px]">
                <span className="text-foreground">Transition switch</span>
                <span className="text-muted-foreground">Interruptible</span>
              </div>
              <div className="flex h-20 w-full items-center justify-center border border-dashed border-border bg-background">
                <button
                  type="button"
                  role="switch"
                  aria-checked={switchMotion.checked}
                  aria-label="Transition toggle switch"
                  onClick={handleToggleSwitch}
                  className={`relative h-8 w-[60px] border p-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                    switchMotion.checked
                      ? "border-[var(--border-strong)] bg-foreground"
                      : "border-border bg-muted"
                  }`}
                  style={{ borderRadius: "9999px" }}
                >
                  <span
                    className={`block size-5 ${
                      switchMotion.checked ? "bg-background" : "bg-foreground"
                    }`}
                    style={{
                      borderRadius: "9999px",
                      transform: switchMotion.checked
                        ? "translateX(28px)"
                        : "translateX(0px)",
                      transition: "transform 500ms var(--ease-out)",
                    }}
                  />
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-dashed border-border bg-background px-3.5 py-2 font-mono text-[11px] text-muted-foreground">
            Rule of thumb: use <strong className="text-foreground">transitions</strong> for interactive state; save <strong className="text-foreground">keyframes</strong> for staged, non-interactive sequences.
          </div>
        </div>
      </section>

      {/* 7. Split and stagger entering elements */}
      <section className="portfolio-note-block" aria-labelledby="detail-stagger">
        <div className="portfolio-note-block-heading-row">
          <h2 id="detail-stagger" className="portfolio-note-block-heading text-balance">
            7. Split and stagger entering elements
          </h2>
          <button
            type="button"
            onClick={() => setStaggerReplayKey((k) => k + 1)}
            className={getToggleClass(true)}
          >
            <span className="inline-flex items-center gap-1.5">
              <RotateCcw className="size-3" aria-hidden="true" />
              Replay
            </span>
          </button>
        </div>
        <p className="portfolio-note-prose">
          Animating an entire view as a single block feels stiff. Splitting it into small tiers with a <code>--stagger</code> delay, short upward travel, and light blur creates an effortless sense of cadence.
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Stagger granularity">
          {staggerPresets.map((preset) => (
            <button
              key={preset.id}
              type="button"
              aria-pressed={preset.id === staggerMode}
              onClick={() => handleSelectStagger(preset.id)}
              className={getToggleClass(preset.id === staggerMode)}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="mt-3 border border-border bg-card p-5">
          <div
            key={`${staggerMode}-${staggerReplayKey}`}
            className="border border-dashed border-border bg-background p-5"
          >
            {staggerMode === "block" ? (
              <div className="note-detail-stagger-item" style={{ "--stagger": 0 } as MotionVars}>
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                  Release 2.4 · Changelog
                </span>
                <h3 className="mt-1.5 text-[20px] font-semibold leading-[1.2] tracking-[-0.025em] text-foreground text-balance">
                  Faster builds with zero config drift
                </h3>
                <p className="mt-2 max-w-[46ch] text-[13.5px] leading-[1.55] text-muted-foreground text-pretty">
                  Incremental caching now warms cold workspaces in under two seconds without manual flags.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="border border-[var(--border-strong)] bg-foreground px-3 py-1.5 font-mono text-[11px] text-background">
                    Read notes
                  </span>
                  <span className="border border-border bg-card px-3 py-1.5 font-mono text-[11px] text-foreground">
                    View diff
                  </span>
                </div>
              </div>
            ) : staggerMode === "sections" ? (
              <div>
                <div
                  className="note-detail-stagger-item"
                  style={{ "--stagger": 0 } as MotionVars}
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                    Release 2.4 · Changelog
                  </span>
                  <h3 className="mt-1.5 text-[20px] font-semibold leading-[1.2] tracking-[-0.025em] text-foreground text-balance">
                    Faster builds with zero config drift
                  </h3>
                </div>
                <div
                  className="note-detail-stagger-item"
                  style={{ "--stagger": 2 } as MotionVars}
                >
                  <p className="mt-2 max-w-[46ch] text-[13.5px] leading-[1.55] text-muted-foreground text-pretty">
                    Incremental caching now warms cold workspaces in under two seconds without manual flags.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="border border-[var(--border-strong)] bg-foreground px-3 py-1.5 font-mono text-[11px] text-background">
                      Read notes
                    </span>
                    <span className="border border-border bg-card px-3 py-1.5 font-mono text-[11px] text-foreground">
                      View diff
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <span
                  className="note-detail-stagger-item block font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground"
                  style={{ "--stagger": 0 } as MotionVars}
                >
                  Release 2.4 · Changelog
                </span>
                <h3 className="mt-1.5 flex flex-wrap gap-x-[0.28em] text-[20px] font-semibold leading-[1.2] tracking-[-0.025em] text-foreground">
                  {staggerHeadingWords.map((word, index) => (
                    <span
                      key={word}
                      className="note-detail-stagger-item inline-block"
                      style={{ "--stagger": index + 1 } as MotionVars}
                    >
                      {word}
                    </span>
                  ))}
                </h3>
                <p
                  className="note-detail-stagger-item mt-2 max-w-[46ch] text-[13.5px] leading-[1.55] text-muted-foreground text-pretty"
                  style={{ "--stagger": staggerHeadingWords.length + 1 } as MotionVars}
                >
                  Incremental caching now warms cold workspaces in under two seconds without manual flags.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span
                    className="note-detail-stagger-item inline-block border border-[var(--border-strong)] bg-foreground px-3 py-1.5 font-mono text-[11px] text-background"
                    style={{ "--stagger": staggerHeadingWords.length + 2 } as MotionVars}
                  >
                    Read notes
                  </span>
                  <span
                    className="note-detail-stagger-item inline-block border border-border bg-card px-3 py-1.5 font-mono text-[11px] text-foreground"
                    style={{ "--stagger": staggerHeadingWords.length + 3 } as MotionVars}
                  >
                    View diff
                  </span>
                </div>
              </div>
            )}
          </div>
          <p className="mt-3 font-mono text-[11px] leading-[1.45] text-muted-foreground">
            {activeStagger.note}
          </p>
          <pre className="mt-3 overflow-x-auto border border-border bg-background px-3 py-2.5 font-mono text-[11px] leading-[1.5] text-foreground">
            <code>{`.stagger-item {\n  --delay: 60ms;\n  animation: enter 420ms var(--ease-out) both;\n  animation-delay: calc(var(--delay) * var(--stagger));\n}`}</code>
          </pre>
        </div>
      </section>

      {/* 8. Subtle exit animations */}
      <section className="portfolio-note-block" aria-labelledby="detail-subtle-exit">
        <div className="portfolio-note-block-heading-row">
          <h2 id="detail-subtle-exit" className="portfolio-note-block-heading text-balance">
            8. Subtle exit animations
          </h2>
          <button
            type="button"
            onClick={() => setExitPanelVisible((v) => !v)}
            className={getToggleClass(exitPanelVisible)}
          >
            {exitPanelVisible ? "Dismiss panels" : "Show panels"}
          </button>
        </div>
        <p className="portfolio-note-prose">
          An exiting drawer or toast does not need to travel 100% off-screen. Shortening the exit distance to ~65% while fading opacity and adding a touch of blur feels faster and keeps attention on the work underneath.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col border border-border bg-card">
            <div className="flex items-center justify-between border-b border-dashed border-border bg-background px-3.5 py-2 font-mono text-[11px]">
              <span className="text-foreground">Full exit</span>
              <span className="text-muted-foreground">translateX(-100%)</span>
            </div>
            <div className="relative h-36 overflow-hidden bg-muted/50 p-4">
              <div className="text-right font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                Workspace canvas
              </div>
              <div
                className="absolute inset-y-3 left-3 w-[72%] border border-border bg-card p-3.5"
                style={{
                  transform: exitPanelVisible ? "translateX(0%)" : "translateX(-115%)",
                  transition: "transform 340ms var(--ease-out)",
                }}
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                  Inspector
                </div>
                <div className="mt-1.5 text-[13px] font-medium text-foreground">
                  Full-distance slide
                </div>
                <div className="mt-1 font-mono text-[10px] text-muted-foreground">
                  Travels all the way past the viewport edge.
                </div>
              </div>
            </div>
            <div className="border-t border-dashed border-border bg-background px-3.5 py-2 font-mono text-[10px] text-muted-foreground">
              translateX(-100%)
            </div>
          </div>

          <div className="flex flex-col border border-[var(--border-strong)] bg-card">
            <div className="flex items-center justify-between border-b border-dashed border-border bg-background px-3.5 py-2 font-mono text-[11px]">
              <span className="text-foreground">Subtle exit</span>
              <span className="text-muted-foreground">65% + opacity + blur</span>
            </div>
            <div className="relative h-36 overflow-hidden bg-muted/50 p-4">
              <div className="text-right font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                Workspace canvas
              </div>
              <div
                className="absolute inset-y-3 left-3 w-[72%] border border-[var(--border-strong)] bg-card p-3.5"
                style={{
                  transform: exitPanelVisible ? "translateX(0%)" : "translateX(-65%)",
                  opacity: exitPanelVisible ? 1 : 0,
                  filter: exitPanelVisible ? "blur(0px)" : "blur(4px)",
                  transition:
                    "transform 260ms var(--ease-out), opacity 220ms var(--ease-out), filter 220ms var(--ease-out)",
                }}
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                  Inspector
                </div>
                <div className="mt-1.5 text-[13px] font-medium text-foreground">
                  Short, quiet fade-out
                </div>
                <div className="mt-1 font-mono text-[10px] text-muted-foreground">
                  Dissolves early so the dismissal feels crisp.
                </div>
              </div>
            </div>
            <div className="border-t border-dashed border-border bg-background px-3.5 py-2 font-mono text-[10px] text-foreground">
              translateX(-65%) · opacity: 0 · blur(4px)
            </div>
          </div>
        </div>
      </section>

      {/* 9. Optical vs geometric alignment */}
      <section className="portfolio-note-block" aria-labelledby="detail-optical-alignment">
        <h2 id="detail-optical-alignment" className="portfolio-note-block-heading text-balance">
          9. Optical vs geometric alignment
        </h2>
        <p className="portfolio-note-prose">
          Math says two shapes are centered, but human eyes weigh mass rather than bounding boxes. Icons carry built-in whitespace and triangles lean heavy on one side—small optical nudges restore visual balance.
        </p>

        {/* Demo A: Button padding */}
        <div className="mt-4 border border-border bg-card">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-border bg-background px-3.5 py-2">
            <span className="font-mono text-[11px] text-foreground">
              Demo A · Label + trailing icon padding
            </span>
            <button
              type="button"
              aria-pressed={showPaddingGuides}
              onClick={() => setShowPaddingGuides((v) => !v)}
              className={getToggleClass(showPaddingGuides)}
            >
              {showPaddingGuides ? "Hide padding" : "Show padding"}
            </button>
          </div>

          <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            {[
              {
                title: "Geometric",
                spec: "24px left / 24px right",
                padLeft: 24,
                padRight: 24,
                note: "Equal padding makes the right side look wider because the arrow has open space around it.",
              },
              {
                title: "Optical",
                spec: "24px left / 20px right",
                padLeft: 24,
                padRight: 20,
                note: "Trimming 4px on the icon side balances the visual weight of both edges.",
              },
            ].map((item) => (
              <div key={item.title} className="flex flex-col items-center p-5">
                <div className="mb-4 flex w-full items-center justify-between font-mono text-[11px]">
                  <span className="text-foreground">{item.title}</span>
                  <span className="text-muted-foreground tabular-nums">{item.spec}</span>
                </div>
                <div className="flex h-24 w-full items-center justify-center border border-dashed border-border bg-background">
                  <div
                    className="relative inline-flex h-10 items-center gap-2 border border-[var(--border-strong)] bg-foreground text-[13px] font-medium text-background"
                    style={{
                      paddingLeft: `${item.padLeft}px`,
                      paddingRight: `${item.padRight}px`,
                    }}
                  >
                    {showPaddingGuides ? (
                      <>
                        <span
                          className="pointer-events-none absolute inset-y-0 left-0 flex items-center justify-center bg-[#0070f3]/30 font-mono text-[9px] text-background tabular-nums"
                          style={{ width: `${item.padLeft}px` }}
                          aria-hidden="true"
                        >
                          {item.padLeft}
                        </span>
                        <span
                          className="pointer-events-none absolute inset-y-0 right-0 flex items-center justify-center bg-[#0070f3]/30 font-mono text-[9px] text-background tabular-nums"
                          style={{ width: `${item.padRight}px` }}
                          aria-hidden="true"
                        >
                          {item.padRight}
                        </span>
                      </>
                    ) : null}
                    <span>Continue</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </div>
                </div>
                <p className="mt-3 w-full font-mono text-[11px] leading-[1.45] text-muted-foreground">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Demo B: Interactive Play / Pause button */}
        <div className="mt-4 border border-border bg-card">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-border bg-background px-3.5 py-2">
            <span className="font-mono text-[11px] text-foreground">
              Demo B · Play ↔ Pause center of mass
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                aria-pressed={isMediaPlaying}
                onClick={() => setIsMediaPlaying((v) => !v)}
                className={getToggleClass(isMediaPlaying)}
              >
                {isMediaPlaying ? "State: Pause" : "State: Play"}
              </button>
              <button
                type="button"
                aria-pressed={showPlayMargin}
                onClick={() => setShowPlayMargin((v) => !v)}
                className={getToggleClass(showPlayMargin)}
              >
                {showPlayMargin ? "Hide margin" : "Show margin"}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            {[
              {
                title: "Geometric center",
                applyOpticalMargin: false,
                spec: "margin-left: 0px",
                note: "Bounding box is centered, so the Play triangle pulls visibly to the left.",
              },
              {
                title: "Optical center",
                applyOpticalMargin: true,
                spec: isMediaPlaying ? "Pause: 0px" : "Play: +2px",
                note: "Only the asymmetric Play triangle receives +2px margin; symmetrical Pause stays at 0px.",
              },
            ].map((item) => {
              const offsetPx = item.applyOpticalMargin && !isMediaPlaying ? 2 : 0;
              return (
                <div key={item.title} className="flex flex-col items-center p-5">
                  <div className="mb-4 flex w-full items-center justify-between font-mono text-[11px]">
                    <span className="text-foreground">{item.title}</span>
                    <span className="text-muted-foreground tabular-nums">{item.spec}</span>
                  </div>
                  <div className="flex h-28 w-full items-center justify-center border border-dashed border-border bg-background">
                    <button
                      type="button"
                      onClick={() => setIsMediaPlaying((v) => !v)}
                      aria-label={isMediaPlaying ? "Pause preview" : "Play preview"}
                      className="relative flex size-16 items-center justify-center border-2 border-[var(--border-strong)] bg-card text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      style={{ borderRadius: "9999px" }}
                    >
                      {showPlayMargin ? (
                        <>
                          <span
                            className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[#0070f3]/45"
                            aria-hidden="true"
                          />
                          <span
                            className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[#0070f3]/45"
                            aria-hidden="true"
                          />
                        </>
                      ) : null}
                      <span className="relative inline-flex items-center justify-center">
                        {showPlayMargin && offsetPx > 0 ? (
                          <span
                            className="pointer-events-none inline-block h-5 bg-[#0070f3]/55"
                            style={{ width: `${offsetPx}px` }}
                            aria-hidden="true"
                          />
                        ) : null}
                        <span
                          className={`inline-flex items-center justify-center ${
                            showPlayMargin
                              ? "outline outline-1 outline-dashed outline-[#0070f3]"
                              : ""
                          }`}
                          style={{
                            marginLeft: showPlayMargin && offsetPx > 0 ? "0px" : `${offsetPx}px`,
                          }}
                        >
                          {isMediaPlaying ? (
                            <svg
                              width="20"
                              height="20"
                              viewBox="0 0 20 20"
                              fill="currentColor"
                              aria-hidden="true"
                            >
                              <rect x="4" y="3" width="4" height="14" />
                              <rect x="12" y="3" width="4" height="14" />
                            </svg>
                          ) : (
                            <svg
                              width="20"
                              height="20"
                              viewBox="0 0 20 20"
                              fill="currentColor"
                              aria-hidden="true"
                            >
                              <polygon points="4,2 18,10 4,18" />
                            </svg>
                          )}
                        </span>
                      </span>
                    </button>
                  </div>
                  <p className="mt-3 w-full font-mono text-[11px] leading-[1.45] text-muted-foreground">
                    {item.note}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Demo C: Asymmetric icon in square icon button */}
        <div className="mt-4 border border-border bg-card">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-border bg-background px-3.5 py-2">
            <span className="font-mono text-[11px] text-foreground">
              Demo C · Asymmetric glyph in square button
            </span>
            <button
              type="button"
              aria-pressed={showSquareMargin}
              onClick={() => setShowSquareMargin((v) => !v)}
              className={getToggleClass(showSquareMargin)}
            >
              {showSquareMargin ? "Hide margin" : "Show margin"}
            </button>
          </div>

          <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            {[
              {
                title: "Geometric",
                spec: "0px, 0px",
                optical: false,
                note: "The paper-plane tip leans toward the top-right corner inside the square frame.",
              },
              {
                title: "Optical",
                spec: "margin: +1.5px top, +1.5px right",
                optical: true,
                note: "A subtle down-left nudge anchors the glyph’s visual mass dead-center.",
              },
            ].map((item) => (
              <div key={item.title} className="flex flex-col items-center p-5">
                <div className="mb-4 flex w-full items-center justify-between font-mono text-[11px]">
                  <span className="text-foreground">{item.title}</span>
                  <span className="text-muted-foreground tabular-nums">{item.spec}</span>
                </div>
                <div className="flex h-24 w-full items-center justify-center border border-dashed border-border bg-background">
                  <div className="relative flex size-14 items-center justify-center border-2 border-[var(--border-strong)] bg-card text-foreground">
                    {showSquareMargin ? (
                      <>
                        <span
                          className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[#0070f3]/45"
                          aria-hidden="true"
                        />
                        <span
                          className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[#0070f3]/45"
                          aria-hidden="true"
                        />
                      </>
                    ) : null}
                    <span
                      className={`relative inline-flex items-center justify-center ${
                        showSquareMargin
                          ? "outline outline-1 outline-dashed outline-[#0070f3]"
                          : ""
                      }`}
                      style={
                        item.optical
                          ? { transform: "translate(-1.5px, 1.5px)" }
                          : undefined
                      }
                    >
                      {showSquareMargin && item.optical ? (
                        <span
                          className="pointer-events-none absolute -top-[2px] -right-[2px] size-1.5 bg-[#0070f3]/70"
                          aria-hidden="true"
                        />
                      ) : null}
                      <Send className="size-5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
                <p className="mt-3 w-full font-mono text-[11px] leading-[1.45] text-muted-foreground">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Shadows instead of borders */}
      <section className="portfolio-note-block" aria-labelledby="detail-shadows-borders">
        <div className="portfolio-note-block-heading-row">
          <h2 id="detail-shadows-borders" className="portfolio-note-block-heading text-balance">
            10. Shadows instead of borders
          </h2>
          <span className="font-mono text-[11px] text-muted-foreground">
            {edgeStyle === "shadow" ? "3-layer shadow" : "1px solid border"}
          </span>
        </div>
        <p className="portfolio-note-prose">
          A solid hex border looks fine on white, but turns muddy or harsh on tinted and gradient backgrounds. Replacing it with a subtle 1px translucent shadow ring plus two soft ambient layers lets edges adapt cleanly to any surface underneath.
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Edge treatment">
            <button
              type="button"
              aria-pressed={edgeStyle === "solid"}
              onClick={() => setEdgeStyle("solid")}
              className={getToggleClass(edgeStyle === "solid")}
            >
              Border
            </button>
            <button
              type="button"
              aria-pressed={edgeStyle === "shadow"}
              onClick={() => setEdgeStyle("shadow")}
              className={getToggleClass(edgeStyle === "shadow")}
            >
              Shadow
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Surface backdrop">
            {shadowSurfacePresets.map((preset) => (
              <button
                key={preset.id}
                type="button"
                aria-pressed={preset.id === shadowSurfaceId}
                onClick={() => setShadowSurfaceId(preset.id)}
                className={getToggleClass(preset.id === shadowSurfaceId)}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 border border-border bg-card p-4">
          <div
            className={`flex min-h-[168px] items-center justify-center p-6 transition-colors ${activeSurface.stageClass}`}
            style={activeSurface.stageStyle}
          >
            <div
              onMouseEnter={() => setCardHovered(true)}
              onMouseLeave={() => setCardHovered(false)}
              onFocus={() => setCardHovered(true)}
              onBlur={() => setCardHovered(false)}
              tabIndex={0}
              className={`w-full max-w-[300px] bg-card p-4 outline-none transition-[transform,box-shadow,border-color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                edgeStyle === "solid" ? "border border-[#b8b8b8] dark:border-[#3b3b3b]" : "border-0"
              }`}
              style={{
                borderRadius: "10px",
                boxShadow: shadowCardBoxShadow,
                transform: cardHovered ? "translateY(-2px)" : "translateY(0px)",
              }}
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                <span>Surface card</span>
                <span>Hover me</span>
              </div>
              <div className="mt-2 text-[14px] font-semibold text-foreground">
                Translucent edge depth
              </div>
              <p className="mt-1 text-[12.5px] leading-[1.45] text-muted-foreground">
                {edgeStyle === "shadow"
                  ? "Ring + tight contact shadow + soft ambient spread elevate smoothly on hover."
                  : "Static 1px solid border stays flat and clashes with tinted backdrops."}
              </p>
            </div>
          </div>

          <p className="mt-3 font-mono text-[11px] leading-[1.45] text-muted-foreground">
            {activeSurface.note}
          </p>

          <pre className="mt-3 overflow-x-auto border border-border bg-background px-3 py-2.5 font-mono text-[11px] leading-[1.5] text-foreground">
            <code>{`/* Rest (light · swap ring to rgba(255,255,255,0.12) in dark) */
box-shadow:
  0 0 0 1px rgba(0, 0, 0, 0.08),
  0 1px 2px -1px rgba(0, 0, 0, 0.08),
  0 3px 8px 0 rgba(0, 0, 0, 0.06);

/* Hover */
box-shadow:
  0 0 0 1px rgba(0, 0, 0, 0.12),
  0 4px 10px -2px rgba(0, 0, 0, 0.12),
  0 12px 24px -6px rgba(0, 0, 0, 0.10);`}</code>
          </pre>
        </div>
      </section>

      {/* 11. Inset outline on images */}
      <section className="portfolio-note-block" aria-labelledby="detail-inset-outline">
        <h2 id="detail-inset-outline" className="portfolio-note-block-heading text-balance">
          11. Inset outline on images
        </h2>
        <p className="portfolio-note-prose">
          When a photo or artwork has bright sky on a white page—or deep shadow on a dark page—its boundary melts into the background. Adding a 1px translucent <code>outline</code> with <code>outline-offset: -1px</code> defines the edge without shifting layout dimensions.
        </p>

        {/* Demo A: Standalone artwork */}
        <div className="mt-4 border border-border bg-card">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-border bg-background px-3.5 py-2">
            <span className="font-mono text-[11px] text-foreground">
              Demo A · Standalone artwork
            </span>
            <div className="inline-flex flex-wrap gap-1.5">
              <button
                type="button"
                aria-pressed={insetOutlineEnabled}
                onClick={() => setInsetOutlineEnabled((v) => !v)}
                className={getToggleClass(insetOutlineEnabled)}
              >
                {insetOutlineEnabled ? "Show outline: ON" : "Show outline: OFF"}
              </button>
              <button
                type="button"
                aria-pressed={imageBackdrop === "light"}
                onClick={() => setImageBackdrop("light")}
                className={getToggleClass(imageBackdrop === "light")}
              >
                Light
              </button>
              <button
                type="button"
                aria-pressed={imageBackdrop === "dark"}
                onClick={() => setImageBackdrop("dark")}
                className={getToggleClass(imageBackdrop === "dark")}
              >
                Dark
              </button>
            </div>
          </div>

          <div className="p-4">
            <div
              className="flex flex-col items-center justify-center p-6 transition-colors"
              style={{
                backgroundColor: imageBackdrop === "light" ? "#ffffff" : "#0b0b0b",
              }}
            >
              <div
                className="relative w-full max-w-[360px] overflow-hidden"
                style={{
                  borderRadius: "8px",
                  outline: insetOutlineEnabled
                    ? imageBackdrop === "light"
                      ? "1px solid rgba(0, 0, 0, 0.1)"
                      : "1px solid rgba(255, 255, 255, 0.14)"
                    : "none",
                  outlineOffset: "-1px",
                }}
              >
                {/* Pure-SVG architectural specimen with both pure-white and near-black edges */}
                <svg
                  viewBox="0 0 360 190"
                  className="block h-auto w-full"
                  role="img"
                  aria-label="Monochrome architectural horizon with bright white sky at the top and deep black foreground at the bottom"
                >
                  <rect x="0" y="0" width="360" height="96" fill="#ffffff" />
                  <rect x="0" y="96" width="360" height="94" fill="#0b0b0b" />
                  <rect x="34" y="42" width="74" height="54" fill="#e6e6e6" />
                  <rect x="50" y="58" width="16" height="38" fill="#181818" />
                  <rect x="132" y="24" width="96" height="72" fill="#d4d4d4" />
                  <rect x="150" y="40" width="60" height="22" fill="#fafafa" />
                  <rect x="248" y="54" width="78" height="42" fill="#ececec" />
                  <line x1="0" y1="96" x2="360" y2="96" stroke="#7a7a7a" strokeWidth="1" />
                  <rect x="34" y="108" width="112" height="10" fill="#222222" />
                  <rect x="34" y="126" width="194" height="6" fill="#1b1b1b" />
                  <circle cx="292" cy="36" r="14" fill="#f3f3f3" />
                </svg>
              </div>
              <div
                className="mt-3 font-mono text-[11px] tabular-nums"
                style={{
                  color: imageBackdrop === "light" ? "#5c5c5c" : "#9a9a9a",
                }}
              >
                {insetOutlineEnabled
                  ? "Top and bottom edges stay crisply bounded."
                  : "No outline — top or bottom edge bleeds into the backdrop."}
              </div>
            </div>

            <pre className="mt-3 overflow-x-auto border border-border bg-background px-3 py-2.5 font-mono text-[11px] leading-[1.5] text-foreground">
              <code>{`img {\n  outline: 1px solid ${imageBackdrop === "light" ? "rgba(0, 0, 0, 0.1)" : "rgba(255, 255, 255, 0.14)"};\n  outline-offset: -1px;\n}`}</code>
            </pre>
          </div>
        </div>

        {/* Demo B: Design-system context */}
        <div className="mt-4 border border-border bg-card">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-border bg-background px-3.5 py-2">
            <span className="font-mono text-[11px] text-foreground">
              Demo B · Design-system context
            </span>
            <button
              type="button"
              aria-pressed={designSystemOutlineEnabled}
              onClick={() => setDesignSystemOutlineEnabled((v) => !v)}
              className={getToggleClass(designSystemOutlineEnabled)}
            >
              {designSystemOutlineEnabled ? "Show outline: ON" : "Show outline: OFF"}
            </button>
          </div>

          <div className="p-4">
            <div className="flex flex-col gap-4 border border-border bg-background p-4 sm:flex-row sm:items-center">
              <div
                className="w-full shrink-0 overflow-hidden sm:w-[144px]"
                style={{
                  borderRadius: "6px",
                  outline: designSystemOutlineEnabled
                    ? "1px solid color-mix(in srgb, var(--foreground) 12%, transparent)"
                    : "none",
                  outlineOffset: "-1px",
                }}
              >
                <svg
                  viewBox="0 0 144 96"
                  className="block h-auto w-full"
                  role="img"
                  aria-label="Monochrome studio thumbnail with light backdrop"
                >
                  <rect x="0" y="0" width="144" height="96" fill="var(--background)" />
                  <rect x="18" y="42" width="38" height="36" fill="var(--muted)" />
                  <rect x="64" y="24" width="58" height="54" fill="var(--border)" />
                  <circle cx="106" cy="40" r="9" fill="var(--foreground)" fillOpacity="0.16" />
                  <line
                    x1="12"
                    y1="78"
                    x2="132"
                    y2="78"
                    stroke="var(--foreground)"
                    strokeOpacity="0.22"
                    strokeWidth="1"
                  />
                </svg>
              </div>

              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="border border-border bg-card px-2 py-0.5 font-mono text-[10px] text-foreground">
                    Media token
                  </span>
                  <span className="border border-border bg-card px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                    1px · 10%
                  </span>
                </div>
                <div className="text-[14px] font-semibold leading-[1.3] text-foreground">
                  Unified edge rhythm across media &amp; chrome
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                  <span className="border border-[var(--border-strong)] bg-foreground px-2.5 py-1 font-mono text-[10px] text-background">
                    Inspect asset
                  </span>
                  <span className="border border-border bg-card px-2.5 py-1 font-mono text-[10px] text-foreground">
                    Copy CSS
                  </span>
                </div>
              </div>
            </div>
            <p className="mt-3 font-mono text-[11px] leading-[1.45] text-muted-foreground">
              {designSystemOutlineEnabled
                ? "With the 1px inset outline on, the thumbnail shares the exact edge crispness of neighboring bordered badges and buttons."
                : "Without the inset outline, the thumbnail floats loosely next to bordered UI controls."}
            </p>
          </div>
        </div>
      </section>

      {/* 12. Quick reference */}
      <section className="portfolio-note-block" aria-labelledby="detail-quick-reference">
        <h2 id="detail-quick-reference" className="portfolio-note-block-heading text-balance">
          12. Quick reference
        </h2>
        <p className="portfolio-note-prose">
          Eleven small defaults that compound into interfaces that feel calmer, sharper, and more responsive.
        </p>

        <dl className="portfolio-note-rules">
          {craftRules.map((rule) => (
            <div key={rule.term} className="portfolio-note-rule">
              <dt>{rule.term}</dt>
              <dd className="font-mono text-[12px] tabular-nums">{rule.spec}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
