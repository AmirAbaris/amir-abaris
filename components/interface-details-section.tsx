"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useNoteLocale } from "@/components/note-locale-provider";
import {
  ArrowRight,
  Check,
  Copy,
  Pause,
  Pencil,
  Play,
  RotateCcw,
  RotateCw,
  Save,
  Star,
} from "lucide-react";

type MotionVars = CSSProperties & Record<`--${string}`, string | number>;

type WrapMode = "balance" | "pretty" | "balance-pretty";
type RadiusField = "outer" | "inner" | "padding";
type IconMorphMode = "none" | "opacity" | "all";
type IconSnippetLang = "motion" | "css";
type SurfaceTone = "light" | "dark";
type CounterStatus = "running" | "paused";
type MenuSpeed = "fast" | "slow";
type StaggerMode = "block" | "sections" | "individual";
type MediaIconState = "play" | "pause";

type WrapModePreset = {
  id: WrapMode;
  label: string;
  titleWrap: "balance" | "pretty";
  descWrap: "balance" | "pretty";
  defaultWidth: number;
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

type InterruptibleToggleState = {
  active: boolean;
  hasInteracted: boolean;
  run: number;
};

type IconMorphPreset = {
  id: IconMorphMode;
  label: string;
  transition: string;
  hiddenTransform: string;
  hiddenFilter: string;
  snippets: Record<IconSnippetLang, string>;
};

type CraftRule = {
  term: string;
  spec: string;
};

const WRAP_MODE_PRESETS: WrapModePreset[] = [
  {
    id: "balance",
    label: "Balance",
    titleWrap: "balance",
    descWrap: "balance",
    defaultWidth: 220,
  },
  {
    id: "pretty",
    label: "Pretty",
    titleWrap: "pretty",
    descWrap: "pretty",
    defaultWidth: 215,
  },
  {
    id: "balance-pretty",
    label: "Balance + Pretty",
    titleWrap: "balance",
    descWrap: "pretty",
    defaultWidth: 260,
  },
];

const ICON_MORPH_PRESETS: IconMorphPreset[] = [
  {
    id: "none",
    label: "No Animation",
    transition: "none",
    hiddenTransform: "scale(1)",
    hiddenFilter: "blur(0px)",
    snippets: {
      motion: `{copied ? <Check size={16} /> : <Copy size={16} />}`,
      css: `.icon { transition: none; }\n.icon[data-hidden="true"] { opacity: 0; }`,
    },
  },
  {
    id: "opacity",
    label: "Opacity",
    transition: "opacity 200ms ease",
    hiddenTransform: "scale(1)",
    hiddenFilter: "blur(0px)",
    snippets: {
      motion: `<AnimatePresence mode="popLayout" initial={false}>\n  <motion.span\n    key={copied ? "check" : "copy"}\n    initial={{ opacity: 0 }}\n    animate={{ opacity: 1 }}\n    exit={{ opacity: 0 }}\n    transition={{ duration: 0.2 }}\n  >\n    {copied ? <Check size={16} /> : <Copy size={16} />}\n  </motion.span>\n</AnimatePresence>`,
      css: `.icon {\n  transition: opacity 200ms ease;\n}\n.icon[data-hidden="true"] {\n  opacity: 0;\n}`,
    },
  },
  {
    id: "all",
    label: "All",
    transition:
      "opacity 240ms var(--ease-out), transform 240ms var(--ease-out), filter 240ms var(--ease-out)",
    hiddenTransform: "scale(0.65)",
    hiddenFilter: "blur(4px)",
    snippets: {
      motion: `<AnimatePresence mode="popLayout" initial={false}>\n  <motion.span\n    key={copied ? "check" : "copy"}\n    initial={{ opacity: 0, scale: 0.65, filter: "blur(4px)" }}\n    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}\n    exit={{ opacity: 0, scale: 0.65, filter: "blur(4px)" }}\n    transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}\n  >\n    {copied ? <Check size={16} /> : <Copy size={16} />}\n  </motion.span>\n</AnimatePresence>`,
      css: `.icon {\n  transition: opacity 240ms var(--ease-out),\n    transform 240ms var(--ease-out),\n    filter 240ms var(--ease-out);\n}\n.icon[data-hidden="true"] {\n  opacity: 0;\n  transform: scale(0.65);\n  filter: blur(4px);\n}`,
    },
  },
];

const MENU_SPEED_CONFIG: Record<MenuSpeed, { label: string; durationMs: number }> = {
  fast: { label: "Fast", durationMs: 260 },
  slow: { label: "Slow", durationMs: 750 },
};

const MENU_ITEMS = [
  { label: "Edit", icon: Pencil },
  { label: "Copy", icon: Copy },
  { label: "Save", icon: Save },
] as const;

const STAGGER_HEADING_WORDS = ["Build", "interfaces", "that", "feel", "effortless"];

const SPECTRUM_STEPS = [
  "#0c4a6e",
  "#075985",
  "#0369a1",
  "#0284c7",
  "#0ea5e9",
  "#38bdf8",
  "#7dd3fc",
  "#e0f2fe",
] as const;

const CRAFT_RULES: CraftRule[] = [
  {
    term: "Text wrapping",
    spec: "text-wrap: balance on headings · text-wrap: pretty on body copy to eliminate orphans.",
  },
  {
    term: "Concentric radii",
    spec: "outer radius = inner radius + padding so nested corners share the exact same center.",
  },
  {
    term: "Icon morph",
    spec: "Crossfade icons with opacity + scale(0.65) + blur(4px) over 240ms ease-out.",
  },
  {
    term: "Text rendering",
    spec: "Apply antialiased (-webkit-font-smoothing: antialiased) on <body> for crisp strokes.",
  },
  {
    term: "Tabular numbers",
    spec: "Use font-variant-numeric: tabular-nums on live counters, timers, and numeric columns.",
  },
  {
    term: "Interruptibility",
    spec: "Prefer CSS transitions over keyframes so user-driven motion redirects mid-flight.",
  },
  {
    term: "Staggered enter",
    spec: "Split reveals with --stagger offsets, translateY(8px), and blur(6px) into sharp focus.",
  },
  {
    term: "Subtle exits",
    spec: "Slide overlays out ~65% while fading opacity to 0 and blur(4px) instead of 100% travel.",
  },
  {
    term: "Optical balance",
    spec: "Trim button right padding (24px / 20px), nudge Play +4px right, and lift stars 2px up.",
  },
  {
    term: "Layered shadows",
    spec: "Use 3-layer translucent box-shadows instead of opaque 1px borders so edges adapt to any surface.",
  },
  {
    term: "Inset outline",
    spec: "Add outline: 1px solid rgba(...) with outline-offset: -1px on images so edges stay anchored.",
  },
];

const CRAFT_RULES_FA: CraftRule[] = [
  {
    term: "شکستن خطوط",
    spec: "برای تیترها text-wrap: balance و برای متن بدنه text-wrap: pretty بگذار تا تک‌کلمه‌های سرگردان حذف شوند.",
  },
  {
    term: "شعاع‌های هم‌مرکز",
    spec: "شعاع بیرونی برابر است با شعاع درونی به علاوه‌ی فاصله‌ی داخلی (padding) تا هر دو قوس یک مرکز مشترک داشته باشند.",
  },
  {
    term: "تبدیل نرم آیکون",
    spec: "آیکون‌ها را با ترکیب opacity، کوچک‌شدن به 0.65 و blur(4px) در ۲۴۰ میلی‌ثانیه به هم تبدیل کن.",
  },
  {
    term: "رندر شفاف متن",
    spec: "کلاس antialiased را روی body فعال کن تا ضخامت حروف در نمایشگرهای با تراکم بالا یکدست بماند.",
  },
  {
    term: "اعداد هم‌عرض",
    spec: "روی شمارنده‌های زنده، تایمرها و ستون‌های عددی از font-variant-numeric: tabular-nums استفاده کن.",
  },
  {
    term: "انیمیشن قابل توقف",
    spec: "ترنزیشن‌های CSS را به کی‌فریم ترجیح بده تا حرکت کاربر در میانه‌ی راه بدون پرش جهت عوض کند.",
  },
  {
    term: "ورود پلکانی",
    spec: "ورود عناصر را با تأخیر پلکانی، کمی جابه‌جایی عمودی و محوشدگی ملایم بشکن تا حس سبکی بدهد.",
  },
  {
    term: "خروج ظریف",
    spec: "به‌جای بیرون کشیدن کامل پنل، حدود ۶۵ درصد حرکتش بده و هم‌زمان محوش کن تا خروج سنگین به نظر نرسد.",
  },
  {
    term: "تراز بصری",
    spec: "شکل‌های نامتقارن مثل مثلث پخش یا ستاره را چند پیکسل به صورت بصری جابه‌جا کن تا در چشم واقعاً وسط بنشینند.",
  },
  {
    term: "سایه به‌جای کادر",
    spec: "به‌جای خط دور یک‌پیکسلی تخت، از سایه‌ی چندلایه‌ی نیمه‌شفاف استفاده کن تا روی هر پس‌زمینه‌ای طبیعی بنشیند.",
  },
  {
    term: "خط دور داخلی تصویر",
    spec: "یک خط دور نیمه‌شفاف داخلی ۱ پیکسلی روی تصاویر بگذار تا لبه‌های هم‌رنگ پس‌زمینه در صفحه محو نشوند.",
  },
];

const toggleButtonBase =
  "rounded-full border px-3 py-1 font-sans text-type-caption font-medium leading-[1.2] tabular-nums shadow-[var(--shadow-xs)] transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function getToggleClass(active: boolean) {
  return active
    ? `${toggleButtonBase} border-primary bg-primary text-primary-foreground`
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

function ComparisonFooter({
  leftLabel,
  rightLabel,
}: {
  leftLabel: string;
  rightLabel: string;
}) {
  return (
    <div className="grid grid-cols-2 divide-x divide-border border-t border-border bg-background font-mono text-[11px]">
      <div className="flex items-center justify-center gap-1.5 px-3 py-2 text-muted-foreground">
        <span aria-hidden="true">×</span>
        <span>{leftLabel}</span>
      </div>
      <div className="flex items-center justify-center gap-1.5 px-3 py-2 text-foreground">
        <span aria-hidden="true">✓</span>
        <span>{rightLabel}</span>
      </div>
    </div>
  );
}

function CheckboxControl({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
}) {
  return (
    <label className="inline-flex cursor-pointer select-none items-center gap-2 font-mono text-[11px] text-muted-foreground hover:text-foreground">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-3.5 w-3.5 accent-foreground"
      />
      <span>{label}</span>
    </label>
  );
}

function CodeBlock({ code }: { code: string }) {
  return (
    <pre dir="ltr" className="mt-3 overflow-x-auto border border-border bg-background px-3.5 py-3 font-mono text-[11px] leading-[1.6] text-foreground">
      <code>{code}</code>
    </pre>
  );
}

export function InterfaceDetailsSection() {
  const { isFa } = useNoteLocale();
  // 1. Text wrapping
  const [wrapMode, setWrapMode] = useState<WrapMode>("balance-pretty");
  const [wrapWidth, setWrapWidth] = useState(260);
  const [showWrapGuides, setShowWrapGuides] = useState(true);

  // 2. Concentric border radius
  const [showRadiusValues, setShowRadiusValues] = useState(true);
  const [radiusState, setRadiusState] = useState<RadiusState>({
    outer: 24,
    inner: 12,
    padding: 12,
  });

  // 3. Contextual icon morph
  const [iconMorphMode, setIconMorphMode] = useState<IconMorphMode>("all");
  const [iconSnippetLang, setIconSnippetLang] = useState<IconSnippetLang>("motion");
  const [isCopied, setIsCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // 4. Crisp text rendering
  const [renderSurface, setRenderSurface] = useState<SurfaceTone>("light");

  // 5. Tabular numbers
  const [counterStatus, setCounterStatus] = useState<CounterStatus>("running");
  const [counterValue, setCounterValue] = useState(1000);

  // 6. Interruptible animations
  const [rotation, setRotation] = useState<RotationState>({ fromDeg: 0, toDeg: 0, run: 0 });
  const [menuSpeed, setMenuSpeed] = useState<MenuSpeed>("slow");
  const [menuMotion, setMenuMotion] = useState<InterruptibleToggleState>({
    active: false,
    hasInteracted: false,
    run: 0,
  });
  const [slideMotion, setSlideMotion] = useState<InterruptibleToggleState>({
    active: false,
    hasInteracted: false,
    run: 0,
  });
  const [sidebarMotion, setSidebarMotion] = useState<InterruptibleToggleState>({
    active: true,
    hasInteracted: false,
    run: 0,
  });

  // 7. Split and stagger
  const [staggerMode, setStaggerMode] = useState<StaggerMode>("individual");
  const [staggerReplayKey, setStaggerReplayKey] = useState(0);

  // 8. Subtle exit animations
  const [exitOpen, setExitOpen] = useState(true);

  // 9. Optical vs geometric alignment
  const [showButtonPadding, setShowButtonPadding] = useState(true);
  const [mediaIcon, setMediaIcon] = useState<MediaIconState>("play");
  const [showPlayMargin, setShowPlayMargin] = useState(true);
  const [showStarMargin, setShowStarMargin] = useState(true);

  // 10. Shadows instead of borders
  const [showTintedBg, setShowTintedBg] = useState(false);

  // 11. Inset outline on images
  const [showArtworkOutline, setShowArtworkOutline] = useState(true);
  const [showSpectrumOutline, setShowSpectrumOutline] = useState(true);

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
      setCounterValue((prev) => (prev >= 1999 ? 1000 : prev + 1));
    }, 45);
    return () => clearInterval(id);
  }, [counterStatus]);

  const activeWrapPreset =
    WRAP_MODE_PRESETS.find((preset) => preset.id === wrapMode) ?? WRAP_MODE_PRESETS[2];
  const activeMorph =
    ICON_MORPH_PRESETS.find((preset) => preset.id === iconMorphMode) ?? ICON_MORPH_PRESETS[2];
  const activeMenuSpeed = MENU_SPEED_CONFIG[menuSpeed];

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

  const handleRotate = () => {
    setRotation((prev) => ({
      fromDeg: prev.toDeg,
      toDeg: prev.toDeg + 90,
      run: prev.run + 1,
    }));
  };

  const handleToggleMenu = () => {
    setMenuMotion((prev) => ({
      active: !prev.active,
      hasInteracted: true,
      run: prev.run + 1,
    }));
  };

  const handleToggleSlide = () => {
    setSlideMotion((prev) => ({
      active: !prev.active,
      hasInteracted: true,
      run: prev.run + 1,
    }));
  };

  const handleToggleSidebar = () => {
    setSidebarMotion((prev) => ({
      active: !prev.active,
      hasInteracted: true,
      run: prev.run + 1,
    }));
  };

  const handleSelectStagger = (mode: StaggerMode) => {
    setStaggerMode(mode);
    setStaggerReplayKey((k) => k + 1);
  };

  const toggleMediaIcon = () => {
    setMediaIcon((prev) => (prev === "play" ? "pause" : "play"));
  };

  return (
    <div>
      {/* 1. Text wrapping */}
      <section className="portfolio-note-block" aria-labelledby="detail-text-wrap">
        <div className="portfolio-note-block-heading-row">
          <h2 id="detail-text-wrap" className="portfolio-note-block-heading text-balance">
            {isFa ? "۱. شکستن خطوط متن" : "1. Text wrapping"}
          </h2>
          <div dir="ltr" className="flex flex-wrap gap-1" role="group" aria-label="Text wrap preset">
            {WRAP_MODE_PRESETS.map((preset) => (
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
        </div>
        <p className="portfolio-note-prose">
          {isFa ? (
            <>
              شکستن پیش‌فرض مرورگر خط اول را تا آخر پر می‌کند و تک‌کلمه‌های سرگردان در خط آخر می‌گذارد. ترکیب{" "}
              <code>text-wrap: balance</code> روی تیترها با <code>text-wrap: pretty</code> روی متن بدنه، ریتم متعادلی می‌سازد.
            </>
          ) : (
            <>
              Default wrapping fills the first line greedily and leaves awkward single-word orphans. Pair{" "}
              <code>text-wrap: balance</code> on headings with <code>text-wrap: pretty</code> on body copy for even rhythm.
            </>
          )}
        </p>

        <div dir="ltr" className="mt-4 overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)]">
          <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            {/* Left: Default */}
            <div className="flex flex-col">
              <div className="border-b border-[var(--border-subtle)] px-3.5 py-2 text-center font-mono text-[10px] text-muted-foreground">
                title wrap | description wrap
              </div>
              <div className="flex min-h-[176px] flex-1 items-stretch justify-center overflow-x-auto px-4">
                <div
                  className={
                    showWrapGuides
                      ? "flex flex-col justify-center border-x border-dashed border-foreground/30 py-6"
                      : "flex flex-col justify-center py-6"
                  }
                  style={{ width: `${wrapWidth}px`, maxWidth: "100%" }}
                >
                  <h3
                    className="text-[16px] font-semibold leading-[1.28] tracking-[-0.02em] text-foreground"
                    style={{ textWrap: "wrap" }}
                  >
                    Ship calmer releases with smaller diffs
                  </h3>
                  <p
                    className="mt-2 text-[13px] leading-[1.55] text-muted-foreground"
                    style={{ textWrap: "wrap" }}
                  >
                    Every layout reads faster when headings break evenly and final lines never leave a lonely word.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Selected preset */}
            <div className="flex flex-col">
              <div className="border-b border-[var(--border-subtle)] px-3.5 py-2 text-center font-mono text-[10px] text-foreground">
                title {activeWrapPreset.titleWrap} | description {activeWrapPreset.descWrap}
              </div>
              <div className="flex min-h-[176px] flex-1 items-stretch justify-center overflow-x-auto px-4">
                <div
                  className={
                    showWrapGuides
                      ? "flex flex-col justify-center border-x border-dashed border-foreground/30 py-6"
                      : "flex flex-col justify-center py-6"
                  }
                  style={{ width: `${wrapWidth}px`, maxWidth: "100%" }}
                >
                  <h3
                    className="text-[16px] font-semibold leading-[1.28] tracking-[-0.02em] text-foreground"
                    style={{ textWrap: activeWrapPreset.titleWrap }}
                  >
                    Ship calmer releases with smaller diffs
                  </h3>
                  <p
                    className="mt-2 text-[13px] leading-[1.55] text-muted-foreground"
                    style={{ textWrap: activeWrapPreset.descWrap }}
                  >
                    Every layout reads faster when headings break evenly and final lines never leave a lonely word.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <ComparisonFooter leftLabel="Default" rightLabel={activeWrapPreset.label} />
        </div>

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)] px-3.5 py-2">
          <label
            htmlFor="wrap-width-slider"
            className="flex min-w-[200px] flex-1 items-center gap-3 font-mono text-[11px] text-foreground tabular-nums"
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
            <span className="w-10 shrink-0 text-right">{wrapWidth}px</span>
          </label>
          <button
            type="button"
            aria-pressed={showWrapGuides}
            onClick={() => setShowWrapGuides((v) => !v)}
            className={getToggleClass(showWrapGuides)}
          >
            {showWrapGuides ? "Hide guides" : "Show guides"}
          </button>
        </div>
      </section>

      {/* 2. Concentric border radius */}
      <section className="portfolio-note-block" aria-labelledby="detail-concentric-radius">
        <div className="portfolio-note-block-heading-row">
          <h2 id="detail-concentric-radius" className="portfolio-note-block-heading text-balance">
            {isFa ? "۲. شعاع گوشه‌های هم‌مرکز" : "2. Concentric border radius"}
          </h2>
          <CheckboxControl
            checked={showRadiusValues}
            onChange={setShowRadiusValues}
            label={isFa ? "نمایش مقادیر" : "Show values"}
          />
        </div>
        <p className="portfolio-note-prose">
          {isFa ? (
            <>
              گوشه‌های گرد تو در تو وقتی شعاع یکسان دارند، جمع و ناهماهنگ دیده می‌شوند. شعاع بیرونی را برابر با{" "}
              <code>inner radius + padding</code> بگذار تا هر دو قوس مرکز مشترک داشته باشند.
            </>
          ) : (
            <>
              Nested rounded corners look pinched when they share the same radius. Set the outer radius to{" "}
              <code>inner radius + padding</code> so both arcs share the same center point.
            </>
          )}
        </p>

        {/* Demo A: Mismatched vs Concentric */}
        <div dir="ltr" className="mt-4 overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)]">
          <div className="grid grid-cols-2 divide-x divide-border">
            {/* Left: Mismatched (12px / 12px) */}
            <div className="flex min-h-[196px] items-center justify-center p-6">
              <div className="relative">
                {showRadiusValues ? (
                  <span className="pointer-events-none absolute -top-6 -left-1 border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground tabular-nums">
                    12px
                  </span>
                ) : null}
                <div
                  className="relative flex h-[112px] w-[112px] items-center justify-center border border-[var(--border-strong)] bg-background"
                  style={{ borderRadius: "12px", padding: "8px" }}
                >
                  {showRadiusValues ? (
                    <svg
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-[1px] -left-[1px]"
                      width="28"
                      height="28"
                      viewBox="0 0 28 28"
                      fill="none"
                    >
                      <path
                        d="M 1 13 A 12 12 0 0 1 13 1"
                        stroke="var(--ring)"
                        strokeWidth="1.5"
                        strokeDasharray="2.5 2"
                      />
                    </svg>
                  ) : null}
                  <div
                    className="relative flex h-[96px] w-[96px] items-center justify-center border border-border bg-muted"
                    style={{ borderRadius: "12px" }}
                  >
                    {showRadiusValues ? (
                      <>
                        <svg
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-[1px] -left-[1px]"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <path
                            d="M 1 13 A 12 12 0 0 1 13 1"
                            stroke="var(--ring)"
                            strokeWidth="1.5"
                            strokeDasharray="2.5 2"
                          />
                        </svg>
                        <span className="pointer-events-none border border-border bg-card px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground tabular-nums">
                          12px
                        </span>
                      </>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Concentric (20px / 12px) */}
            <div className="flex min-h-[196px] items-center justify-center p-6">
              <div className="relative">
                {showRadiusValues ? (
                  <span className="pointer-events-none absolute -top-6 -left-1 border border-[var(--border-strong)] bg-background px-1.5 py-0.5 font-mono text-[10px] text-foreground tabular-nums">
                    20px
                  </span>
                ) : null}
                <div
                  className="relative flex h-[112px] w-[112px] items-center justify-center border border-[var(--border-strong)] bg-background"
                  style={{ borderRadius: "20px", padding: "8px" }}
                >
                  {showRadiusValues ? (
                    <svg
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-[1px] -left-[1px]"
                      width="28"
                      height="28"
                      viewBox="0 0 28 28"
                      fill="none"
                    >
                      <path
                        d="M 1 21 A 20 20 0 0 1 21 1"
                        stroke="var(--ring)"
                        strokeWidth="1.5"
                        strokeDasharray="2.5 2"
                      />
                    </svg>
                  ) : null}
                  <div
                    className="relative flex h-[96px] w-[96px] items-center justify-center border border-border bg-muted"
                    style={{ borderRadius: "12px" }}
                  >
                    {showRadiusValues ? (
                      <>
                        <svg
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-[1px] -left-[1px]"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <path
                            d="M 1 13 A 12 12 0 0 1 13 1"
                            stroke="var(--ring)"
                            strokeWidth="1.5"
                            strokeDasharray="2.5 2"
                          />
                        </svg>
                        <span className="pointer-events-none border border-border bg-card px-1.5 py-0.5 font-mono text-[10px] text-foreground tabular-nums">
                          12px
                        </span>
                      </>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <ComparisonFooter leftLabel="Mismatched" rightLabel="Concentric" />
        </div>

        {/* Formula bar */}
        <div className="mt-3 flex items-center justify-center border border-dashed border-border bg-background px-4 py-2.5 font-mono text-[12px] text-foreground">
          outer radius = inner radius + padding
        </div>

        {/* Demo B: Interactive 3-slider calculator */}
        <div className="mt-3 overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)]">
          <div className="flex min-h-[192px] flex-col items-center justify-center gap-4 p-6">
            <div
              className="flex h-[128px] w-[128px] items-center justify-center border border-[var(--border-strong)] bg-background transition-[border-radius,padding] duration-100"
              style={{
                borderRadius: `${radiusState.outer}px`,
                padding: `${radiusState.padding}px`,
              }}
            >
              <div
                className="h-full w-full border border-border bg-muted transition-[border-radius] duration-100"
                style={{ borderRadius: `${radiusState.inner}px` }}
              />
            </div>
            <div className="font-mono text-[11px] text-muted-foreground tabular-nums">
              {radiusState.outer}px = {radiusState.inner}px + {radiusState.padding}px
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 border-t border-border bg-background p-4 sm:grid-cols-3">
            <div>
              <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] tabular-nums">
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
              <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] tabular-nums">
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
              <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] tabular-nums">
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
        </div>
      </section>

      {/* 3. Contextual icon morph */}
      <section className="portfolio-note-block" aria-labelledby="detail-icon-morph">
        <div className="portfolio-note-block-heading-row">
          <h2 id="detail-icon-morph" className="portfolio-note-block-heading text-balance">
            {isFa ? "۳. تبدیل نرم آیکون در تغییر وضعیت" : "3. Contextual icon morph"}
          </h2>
          <span className={isFa ? "text-[12px] text-muted-foreground" : "font-mono text-[11px] text-muted-foreground"}>
            {isFa ? "روی هر آیکون کلیک کن" : "Click either icon"}
          </span>
        </div>
        <p className="portfolio-note-prose">
          {isFa ? (
            <>
              عوض کردن ناگهانی دو آیکون خشک و بریده به نظر می‌رسد. ترکیب لایه‌ای <code>opacity</code>، <code>scale</code> و کمی{" "}
              <code>blur</code> یک برش سخت را به یک تبدیل پیوسته عوض می‌کند.
            </>
          ) : (
            <>
              Swapping icons instantly feels abrupt. Layering <code>opacity</code>, <code>scale</code>, and a subtle{" "}
              <code>blur</code> turns a hard cut into one continuous morph.
            </>
          )}
        </p>

        <div dir="ltr" className="mt-4 overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)]">
          <div className="grid grid-cols-2 divide-x divide-border">
            {/* Left: No animation */}
            <div className="flex min-h-[144px] items-center justify-center p-6">
              <button
                type="button"
                onClick={handleCopyToggle}
                aria-label={isCopied ? "Copied (no animation)" : "Copy (no animation)"}
                className="relative inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-border bg-background text-foreground transition-colors hover:border-[var(--border-strong)]"
              >
                {isCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>

            {/* Right: Animated */}
            <div className="flex min-h-[144px] items-center justify-center p-6">
              <button
                type="button"
                onClick={handleCopyToggle}
                aria-label={isCopied ? "Copied (animated)" : "Copy (animated)"}
                className="relative inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-[var(--border-strong)] bg-background text-foreground transition-colors hover:bg-muted"
              >
                <span
                  aria-hidden="true"
                  className="absolute inline-flex items-center justify-center"
                  style={{
                    transition: activeMorph.transition,
                    opacity: isCopied ? 0 : 1,
                    transform: isCopied ? activeMorph.hiddenTransform : "scale(1)",
                    filter: isCopied ? activeMorph.hiddenFilter : "blur(0px)",
                  }}
                >
                  <Copy className="h-4 w-4" />
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inline-flex items-center justify-center"
                  style={{
                    transition: activeMorph.transition,
                    opacity: isCopied ? 1 : 0,
                    transform: isCopied ? "scale(1)" : activeMorph.hiddenTransform,
                    filter: isCopied ? "blur(0px)" : activeMorph.hiddenFilter,
                  }}
                >
                  <Check className="h-4 w-4" />
                </span>
              </button>
            </div>
          </div>

          <ComparisonFooter leftLabel="No animation" rightLabel={`Animated · ${activeMorph.label}`} />
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1" role="group" aria-label="Icon morph mode">
            {ICON_MORPH_PRESETS.map((preset) => (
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
          <div className="flex gap-1" role="group" aria-label="Snippet language">
            {(["motion", "css"] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                aria-pressed={iconSnippetLang === lang}
                onClick={() => setIconSnippetLang(lang)}
                className={getToggleClass(iconSnippetLang === lang)}
              >
                {lang === "motion" ? "Motion" : "CSS"}
              </button>
            ))}
          </div>
        </div>

        <CodeBlock code={activeMorph.snippets[iconSnippetLang]} />
      </section>

      {/* 4. Crisp text rendering */}
      <section className="portfolio-note-block" aria-labelledby="detail-font-smoothing">
        <div className="portfolio-note-block-heading-row">
          <h2 id="detail-font-smoothing" className="portfolio-note-block-heading text-balance">
            {isFa ? "۴. رندر شفاف و یکدست متن" : "4. Crisp text rendering"}
          </h2>
          <div dir="ltr" className="flex gap-1" role="group" aria-label="Preview surface">
            {(["light", "dark"] as const).map((tone) => (
              <button
                key={tone}
                type="button"
                aria-pressed={renderSurface === tone}
                onClick={() => setRenderSurface(tone)}
                className={getToggleClass(renderSurface === tone)}
              >
                {tone === "light" ? "Light" : "Dark"}
              </button>
            ))}
          </div>
        </div>
        <p className="portfolio-note-prose">
          {isFa ? (
            <>
              رندر زیرپیکسلی می‌تواند متن روشن روی پس‌زمینه‌ی تیره و فونت‌های بدون دندانه را ضخیم‌تر از حد واقعی نشان دهد. فعال کردن{" "}
              <code>antialiased</code> روی <code>&lt;body&gt;</code> ضخامت خطوط را یکنواخت و شفاف نگه می‌دارد.
            </>
          ) : (
            <>
              Subpixel rendering can make light-on-dark and high-DPI sans-serif strokes look heavier than intended. Enabling{" "}
              <code>antialiased</code> on <code>&lt;body&gt;</code> keeps stroke weight even and crisp.
            </>
          )}
        </p>

        <div dir="ltr" className="mt-4 overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)]">
          <div
            className={
              renderSurface === "dark"
                ? "grid grid-cols-1 divide-y divide-[#242424] bg-[#0a0a0a] text-[#f2f2f2] sm:grid-cols-2 sm:divide-x sm:divide-y-0"
                : "grid grid-cols-1 divide-y divide-[#e4e4e4] bg-[#ffffff] text-[#111111] sm:grid-cols-2 sm:divide-x sm:divide-y-0"
            }
          >
            <div
              className="flex min-h-[152px] flex-col justify-center px-6 py-7 subpixel-antialiased"
              style={{ WebkitFontSmoothing: "auto" }}
            >
              <p className="text-[20px] font-medium leading-[1.3] tracking-[-0.02em]">
                Details make the design.
              </p>
              <p className="mt-2 text-[13px] leading-[1.55] opacity-70">
                Subpixel antialiasing thickens stems on modern high-density displays.
              </p>
            </div>

            <div
              className="flex min-h-[152px] flex-col justify-center px-6 py-7 antialiased"
              style={{ WebkitFontSmoothing: "antialiased" }}
            >
              <p className="text-[20px] font-medium leading-[1.3] tracking-[-0.02em]">
                Details make the design.
              </p>
              <p className="mt-2 text-[13px] leading-[1.55] opacity-70">
                Grayscale antialiasing keeps counters clean and stroke weights balanced.
              </p>
            </div>
          </div>

          <ComparisonFooter leftLabel="Subpixel rendering" rightLabel="Antialiased rendering" />
        </div>

        <CodeBlock
          code={`// app/layout.tsx\nexport default function RootLayout({ children }: { children: React.ReactNode }) {\n  return (\n    <html lang="en">\n      <body className="antialiased">{children}</body>\n    </html>\n  );\n}`}
        />
      </section>

      {/* 5. Tabular numbers */}
      <section className="portfolio-note-block" aria-labelledby="detail-tabular-nums">
        <div className="portfolio-note-block-heading-row">
          <h2 id="detail-tabular-nums" className="portfolio-note-block-heading text-balance">
            {isFa ? "۵. اعداد هم‌عرض (جدولی)" : "5. Tabular numbers"}
          </h2>
          <div dir="ltr" className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                setCounterStatus((prev) => (prev === "running" ? "paused" : "running"))
              }
              className={getToggleClass(counterStatus === "running")}
            >
              <span className="inline-flex items-center gap-1.5">
                {counterStatus === "running" ? (
                  <>
                    <Pause className="h-3 w-3" /> Pause
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3" /> Play
                  </>
                )}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setCounterValue(1000)}
              className={getToggleClass(false)}
              aria-label="Reset counter"
            >
              <RotateCcw className="h-3 w-3" />
            </button>
          </div>
        </div>
        <p className="portfolio-note-prose">
          {isFa ? (
            <>
              اعداد متناسب عرض یکسانی ندارند و باعث می‌شوند شمارنده‌های زنده و قیمت‌ها مدام به چپ و راست بلرزند. ویژگی{" "}
              <code>tabular-nums</code> به همه‌ی ارقام عرض دقیقاً برابر می‌دهد.
            </>
          ) : (
            <>
              Proportional digits vary in width, causing live counters and prices to jitter horizontally.{" "}
              <code>tabular-nums</code> gives every digit the exact same advance width.
            </>
          )}
        </p>

        <div dir="ltr" className="mt-4 overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)]">
          <div className="grid grid-cols-2 divide-x divide-border">
            <div className="flex min-h-[144px] items-center justify-center p-6">
              <div
                className="inline-flex items-center justify-center rounded-[8px] border border-border bg-background px-4 py-2 font-sans text-[26px] font-medium leading-none tracking-[-0.02em] text-foreground"
                style={{ fontVariantNumeric: "proportional-nums" }}
              >
                {counterValue}
              </div>
            </div>

            <div className="flex min-h-[144px] items-center justify-center p-6">
              <div className="inline-flex items-center justify-center rounded-[8px] border border-[var(--border-strong)] bg-background px-4 py-2 font-sans text-[26px] font-medium leading-none tracking-[-0.02em] text-foreground tabular-nums">
                {counterValue}
              </div>
            </div>
          </div>

          <ComparisonFooter leftLabel="proportional-nums" rightLabel="tabular-nums" />
        </div>
      </section>

      {/* 6. Interruptible animations */}
      <section className="portfolio-note-block" aria-labelledby="detail-interruptible">
        <div className="portfolio-note-block-heading-row">
          <h2 id="detail-interruptible" className="portfolio-note-block-heading text-balance">
            {isFa ? "۶. انیمیشن‌های قابل توقف" : "6. Interruptible animations"}
          </h2>
          <span className={isFa ? "text-[12px] text-muted-foreground" : "font-mono text-[11px] text-muted-foreground"}>
            {isFa ? "وسط حرکت تندتند کلیک کن" : "Click rapidly mid-flight"}
          </span>
        </div>
        <p className="portfolio-note-prose">
          {isFa
            ? "انیمیشن‌های کی‌فریم بین دو نقطه‌ی ثابت شروع و پایان حرکت می‌کنند، بنابراین اجرای دوباره وسط حرکت باعث پرش تند می‌شود. ترنزیشن‌های CSS همیشه از موقعیت فعلی عنصر ادامه می‌دهند."
            : "Keyframe timelines play from fixed start and end states, so triggering them mid-flight causes harsh snaps. CSS transitions always interpolate from the element's current computed position."}
        </p>

        {/* Demo A: Rotate */}
        <div dir="ltr" className="mt-4 overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)]">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--band-warm)] px-3.5 py-2">
            <span className="font-mono text-[11px] text-muted-foreground">A · Rotate</span>
            <button type="button" onClick={handleRotate} className={getToggleClass(false)}>
              <span className="inline-flex items-center gap-1.5">
                <RotateCw className="h-3 w-3" /> Rotate
              </span>
            </button>
          </div>
          <div className="grid grid-cols-2 divide-x divide-border">
            <div className="flex min-h-[144px] items-center justify-center p-6">
              <div
                key={`kf-rot-${rotation.run}`}
                className="relative h-16 w-16 rounded-[12px] border border-border bg-muted"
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
                <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-muted-foreground" />
              </div>
            </div>
            <div className="flex min-h-[144px] items-center justify-center p-6">
              <div
                className="relative h-16 w-16 rounded-[12px] border border-[var(--border-strong)] bg-foreground"
                style={{
                  transform: `rotate(${rotation.toDeg}deg)`,
                  transition: "transform 650ms var(--ease-out)",
                }}
              >
                <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-background" />
              </div>
            </div>
          </div>
          <ComparisonFooter leftLabel="Keyframe" rightLabel="Transition" />
        </div>

        {/* Demo B: Dropdown Menu */}
        <div dir="ltr" className="mt-4 overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)]">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--band-warm)] px-3.5 py-2">
            <span className="font-mono text-[11px] text-muted-foreground">B · Dropdown Menu</span>
            <div className="flex gap-1" role="group" aria-label="Dropdown speed">
              {(["fast", "slow"] as const).map((speed) => (
                <button
                  key={speed}
                  type="button"
                  aria-pressed={menuSpeed === speed}
                  onClick={() => setMenuSpeed(speed)}
                  className={getToggleClass(menuSpeed === speed)}
                >
                  {MENU_SPEED_CONFIG[speed].label}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 divide-x divide-border">
            {/* Keyframe menu */}
            <div className="flex min-h-[212px] flex-col items-center pt-6 pb-4">
              <div className="relative flex flex-col items-center">
                <button
                  type="button"
                  onClick={handleToggleMenu}
                  className="rounded-[8px] border border-border bg-background px-3.5 py-1.5 font-mono text-[12px] text-foreground hover:border-[var(--border-strong)]"
                >
                  Menu
                </button>
                <div
                  key={`kf-menu-${menuMotion.run}`}
                  className="mt-2 w-[124px] rounded-[8px] border border-border bg-background p-1 shadow-sm"
                  style={
                    menuMotion.hasInteracted
                      ? {
                          animation: `${
                            menuMotion.active ? "note-detail-menu-open" : "note-detail-menu-close"
                          } ${activeMenuSpeed.durationMs}ms var(--ease-out) forwards`,
                          pointerEvents: menuMotion.active ? "auto" : "none",
                        }
                      : {
                          opacity: 0,
                          transform: "translateY(-6px) scale(0.96)",
                          pointerEvents: "none",
                        }
                  }
                >
                  {MENU_ITEMS.map(({ label, icon: Icon }) => (
                    <div
                      key={label}
                      className="flex items-center gap-2 rounded-[4px] px-2.5 py-1.5 font-sans text-[12px] text-foreground"
                    >
                      <Icon className="h-3.5 w-3.5 text-muted-foreground" />
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Transition menu */}
            <div className="flex min-h-[212px] flex-col items-center pt-6 pb-4">
              <div className="relative flex flex-col items-center">
                <button
                  type="button"
                  onClick={handleToggleMenu}
                  className="rounded-[8px] border border-[var(--border-strong)] bg-background px-3.5 py-1.5 font-mono text-[12px] text-foreground hover:bg-muted"
                >
                  Menu
                </button>
                <div
                  className="mt-2 w-[124px] rounded-[8px] border border-[var(--border-strong)] bg-background p-1 shadow-sm"
                  style={{
                    opacity: menuMotion.active ? 1 : 0,
                    transform: menuMotion.active
                      ? "translateY(0) scale(1)"
                      : "translateY(-6px) scale(0.96)",
                    pointerEvents: menuMotion.active ? "auto" : "none",
                    transition: `opacity ${activeMenuSpeed.durationMs}ms var(--ease-out), transform ${activeMenuSpeed.durationMs}ms var(--ease-out)`,
                  }}
                >
                  {MENU_ITEMS.map(({ label, icon: Icon }) => (
                    <div
                      key={label}
                      className="flex items-center gap-2 rounded-[4px] px-2.5 py-1.5 font-sans text-[12px] text-foreground"
                    >
                      <Icon className="h-3.5 w-3.5 text-muted-foreground" />
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <ComparisonFooter leftLabel="Keyframe" rightLabel="Transition" />
        </div>

        {/* Demo C: Horizontal sliding squares */}
        <div dir="ltr" className="mt-4 overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)]">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--band-warm)] px-3.5 py-2">
            <span className="font-mono text-[11px] text-muted-foreground">
              C · Mid-flight reversal
            </span>
            <span className="font-mono text-[10px] text-muted-foreground">900ms travel</span>
          </div>

          <div className="flex min-h-[168px] flex-col items-center justify-center gap-5 px-6 py-7">
            <div className="flex flex-col gap-3">
              {/* Top track: Keyframe */}
              <div className="flex items-center gap-3">
                <span className="w-[74px] text-right font-mono text-[10px] text-muted-foreground">
                  × Keyframe
                </span>
                <div className="relative h-[52px] w-[212px] rounded-[10px] border border-dashed border-border bg-background/60">
                  <div
                    key={`kf-slide-${slideMotion.run}`}
                    className="h-[52px] w-[52px] rounded-[10px] border border-border bg-muted"
                    style={
                      slideMotion.hasInteracted
                        ? {
                            animation: `${
                              slideMotion.active
                                ? "note-detail-slide-right"
                                : "note-detail-slide-left"
                            } 900ms var(--ease-out) forwards`,
                          }
                        : { transform: "translateX(0px)" }
                    }
                  />
                </div>
              </div>

              {/* Bottom track: Transition */}
              <div className="flex items-center gap-3">
                <span className="w-[74px] text-right font-mono text-[10px] text-foreground">
                  ✓ Transition
                </span>
                <div className="relative h-[52px] w-[212px] rounded-[10px] border border-dashed border-border bg-background/60">
                  <div
                    className="h-[52px] w-[52px] rounded-[10px] border border-[var(--border-strong)] bg-foreground"
                    style={{
                      transform: `translateX(${slideMotion.active ? 160 : 0}px)`,
                      transition: "transform 900ms var(--ease-out)",
                    }}
                  />
                </div>
              </div>
            </div>

            <button type="button" onClick={handleToggleSlide} className={getToggleClass(false)}>
              Animate
            </button>
          </div>
        </div>

        {/* Demo D: Wireframe app windows with sliding sidebar */}
        <div dir="ltr" className="mt-4 overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)]">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--band-warm)] px-3.5 py-2">
            <span className="font-mono text-[11px] text-muted-foreground">
              D · Inspector drawer
            </span>
            <button type="button" onClick={handleToggleSidebar} className={getToggleClass(false)}>
              Toggle
            </button>
          </div>

          <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            {/* Left: Keyframe wireframe */}
            <div className="flex min-h-[168px] items-center justify-center p-6">
              <div className="relative h-[124px] w-[168px] overflow-hidden rounded-[8px] border border-border bg-background">
                <div className="flex h-6 items-center gap-1.5 border-b border-border px-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-border" />
                  <span className="h-1.5 w-1.5 rounded-full bg-border" />
                  <span className="h-1.5 w-1.5 rounded-full bg-border" />
                </div>
                <div className="space-y-2 p-3">
                  <div className="h-2 w-16 rounded-[2px] bg-muted" />
                  <div className="h-2 w-24 rounded-[2px] bg-muted" />
                  <div className="h-2 w-20 rounded-[2px] bg-muted" />
                  <div className="h-2 w-14 rounded-[2px] bg-muted" />
                </div>
                <div
                  key={`kf-sidebar-${sidebarMotion.run}`}
                  className="absolute top-6 right-0 bottom-0 w-[62px] border-l border-border bg-card p-2"
                  style={
                    sidebarMotion.hasInteracted
                      ? {
                          animation: `${
                            sidebarMotion.active
                              ? "note-detail-sidebar-open"
                              : "note-detail-sidebar-close"
                          } 700ms var(--ease-out) forwards`,
                        }
                      : {
                          transform: sidebarMotion.active ? "translateX(0%)" : "translateX(100%)",
                        }
                  }
                >
                  <div className="space-y-1.5">
                    <div className="h-1.5 w-8 rounded-[2px] bg-muted-foreground/40" />
                    <div className="h-1.5 w-10 rounded-[2px] bg-muted" />
                    <div className="h-1.5 w-7 rounded-[2px] bg-muted" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Transition wireframe */}
            <div className="flex min-h-[168px] items-center justify-center p-6">
              <div className="relative h-[124px] w-[168px] overflow-hidden rounded-[8px] border border-[var(--border-strong)] bg-background">
                <div className="flex h-6 items-center gap-1.5 border-b border-border px-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-foreground/40" />
                  <span className="h-1.5 w-1.5 rounded-full bg-foreground/25" />
                  <span className="h-1.5 w-1.5 rounded-full bg-foreground/15" />
                </div>
                <div className="space-y-2 p-3">
                  <div className="h-2 w-16 rounded-[2px] bg-muted" />
                  <div className="h-2 w-24 rounded-[2px] bg-muted" />
                  <div className="h-2 w-20 rounded-[2px] bg-muted" />
                  <div className="h-2 w-14 rounded-[2px] bg-muted" />
                </div>
                <div
                  className="absolute top-6 right-0 bottom-0 w-[62px] border-l border-[var(--border-strong)] bg-card p-2"
                  style={{
                    transform: sidebarMotion.active ? "translateX(0%)" : "translateX(100%)",
                    transition: "transform 700ms var(--ease-out)",
                  }}
                >
                  <div className="space-y-1.5">
                    <div className="h-1.5 w-8 rounded-[2px] bg-foreground/50" />
                    <div className="h-1.5 w-10 rounded-[2px] bg-muted" />
                    <div className="h-1.5 w-7 rounded-[2px] bg-muted" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <ComparisonFooter leftLabel="Keyframe" rightLabel="Transition" />
        </div>
      </section>

      {/* 7. Split and stagger entering elements */}
      <section className="portfolio-note-block" aria-labelledby="detail-stagger">
        <div className="portfolio-note-block-heading-row">
          <h2 id="detail-stagger" className="portfolio-note-block-heading text-balance">
            {isFa ? "۷. شکستن و ورود پلکانی عناصر" : "7. Split and stagger entering elements"}
          </h2>
        </div>
        <p className="portfolio-note-prose">
          {isFa ? (
            <>
              ظاهر شدن یکجای یک کارت حس سنگینی دارد. شکستن ورود به چند لایه یا کلمه‌ها و کنترل‌های جداگانه با تأخیرهای کوچک{" "}
              <code>--stagger</code> وضوح و ریتم می‌سازد.
            </>
          ) : (
            <>
              Revealing an entire card at once feels heavy. Breaking the entrance into tiers—or individual words and
              controls—with small <code>--stagger</code> offsets creates clarity and momentum.
            </>
          )}
        </p>

        <div dir="ltr" className="mt-4 overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)]">
          <div
            key={`stagger-${staggerMode}-${staggerReplayKey}`}
            className="flex min-h-[224px] flex-col items-start justify-center px-7 py-8 sm:px-10"
          >
            {staggerMode === "block" ? (
              <div className="note-detail-stagger-item max-w-[380px]" style={{ "--stagger": 0 } as MotionVars}>
                <h3 className="text-[24px] font-semibold leading-[1.2] tracking-[-0.025em] text-foreground text-balance">
                  Build interfaces that feel effortless
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.55] text-muted-foreground text-pretty">
                  Careful timing, optical balance, and subtle exits turn ordinary screens into memorable software.
                </p>
                <div className="mt-5 flex items-center gap-2.5">
                  <span className="inline-flex items-center rounded-[6px] bg-foreground px-3.5 py-1.5 font-mono text-[11px] text-background">
                    Primary
                  </span>
                  <span className="inline-flex items-center rounded-[6px] border border-border bg-background px-3.5 py-1.5 font-mono text-[11px] text-foreground">
                    Secondary
                  </span>
                </div>
              </div>
            ) : staggerMode === "sections" ? (
              <div className="max-w-[380px]">
                <h3
                  className="note-detail-stagger-item text-[24px] font-semibold leading-[1.2] tracking-[-0.025em] text-foreground text-balance"
                  style={{ "--stagger": 0 } as MotionVars}
                >
                  Build interfaces that feel effortless
                </h3>
                <p
                  className="note-detail-stagger-item mt-2.5 text-[14px] leading-[1.55] text-muted-foreground text-pretty"
                  style={{ "--stagger": 2 } as MotionVars}
                >
                  Careful timing, optical balance, and subtle exits turn ordinary screens into memorable software.
                </p>
                <div
                  className="note-detail-stagger-item mt-5 flex items-center gap-2.5"
                  style={{ "--stagger": 4 } as MotionVars}
                >
                  <span className="inline-flex items-center rounded-[6px] bg-foreground px-3.5 py-1.5 font-mono text-[11px] text-background">
                    Primary
                  </span>
                  <span className="inline-flex items-center rounded-[6px] border border-border bg-background px-3.5 py-1.5 font-mono text-[11px] text-foreground">
                    Secondary
                  </span>
                </div>
              </div>
            ) : (
              <div className="max-w-[380px]">
                <h3 className="flex flex-wrap gap-x-1.5 text-[24px] font-semibold leading-[1.2] tracking-[-0.025em] text-foreground">
                  {STAGGER_HEADING_WORDS.map((word, idx) => (
                    <span
                      key={word}
                      className="note-detail-stagger-item inline-block"
                      style={{ "--stagger": idx } as MotionVars}
                    >
                      {word}
                    </span>
                  ))}
                </h3>
                <p
                  className="note-detail-stagger-item mt-2.5 text-[14px] leading-[1.55] text-muted-foreground text-pretty"
                  style={{ "--stagger": 5 } as MotionVars}
                >
                  Careful timing, optical balance, and subtle exits turn ordinary screens into memorable software.
                </p>
                <div className="mt-5 flex items-center gap-2.5">
                  <span
                    className="note-detail-stagger-item inline-flex items-center rounded-[6px] bg-foreground px-3.5 py-1.5 font-mono text-[11px] text-background"
                    style={{ "--stagger": 6 } as MotionVars}
                  >
                    Primary
                  </span>
                  <span
                    className="note-detail-stagger-item inline-flex items-center rounded-[6px] border border-border bg-background px-3.5 py-1.5 font-mono text-[11px] text-foreground"
                    style={{ "--stagger": 7 } as MotionVars}
                  >
                    Secondary
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-background px-3.5 py-2.5">
            <div className="flex flex-wrap gap-1" role="group" aria-label="Stagger mode">
              <button
                type="button"
                aria-pressed={staggerMode === "block"}
                onClick={() => handleSelectStagger("block")}
                className={getToggleClass(staggerMode === "block")}
              >
                × Block
              </button>
              <button
                type="button"
                aria-pressed={staggerMode === "sections"}
                onClick={() => handleSelectStagger("sections")}
                className={getToggleClass(staggerMode === "sections")}
              >
                ✓ Sections
              </button>
              <button
                type="button"
                aria-pressed={staggerMode === "individual"}
                onClick={() => handleSelectStagger("individual")}
                className={getToggleClass(staggerMode === "individual")}
              >
                ✓ Individual
              </button>
            </div>
            <button
              type="button"
              onClick={() => setStaggerReplayKey((k) => k + 1)}
              className={getToggleClass(false)}
              aria-label="Replay stagger animation"
            >
              <span className="inline-flex items-center gap-1.5">
                <RotateCcw className="h-3 w-3" /> Replay
              </span>
            </button>
          </div>
        </div>

        <CodeBlock
          code={`.stagger-item {\n  --delay: 60ms;\n  animation: enter 420ms var(--ease-out) both;\n  animation-delay: calc(var(--delay) * var(--stagger, 0));\n}\n@keyframes enter {\n  from { opacity: 0; transform: translateY(8px); filter: blur(6px); }\n}`}
        />
      </section>

      {/* 8. Make exit animations subtle */}
      <section className="portfolio-note-block" aria-labelledby="detail-subtle-exit">
        <div className="portfolio-note-block-heading-row">
          <h2 id="detail-subtle-exit" className="portfolio-note-block-heading text-balance">
            {isFa ? "۸. انیمیشن خروج را ظریف نگه دار" : "8. Make exit animations subtle"}
          </h2>
          <button
            type="button"
            onClick={() => setExitOpen((v) => !v)}
            className={getToggleClass(false)}
          >
            {isFa ? "اجرا" : "Animate"}
          </button>
        </div>
        <p className="portfolio-note-prose">
          {isFa ? (
            <>
              بیرون کشیدن ۱۰۰ درصدی یک پنل از صفحه، خروج را کند و نمایشی می‌کند. حدود <code>-65%</code> متوقفش کن و هم‌زمان با کم کردن شفافیت و کمی محوشدگی بگذار بی‌دردسر ناپدید شود.
            </>
          ) : (
            <>
              Sliding a panel 100% off-screen makes exits feel slow and theatrical. Stop around <code>-65%</code> while
              fading opacity and adding a touch of blur so dismissed surfaces vanish effortlessly.
            </>
          )}
        </p>

        <div dir="ltr" className="mt-4 overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)]">
          <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            {/* Left: Full exit */}
            <div className="relative h-44 overflow-hidden bg-background p-3">
              <div
                className="flex h-full w-[136px] flex-col justify-between rounded-[8px] border border-border bg-card p-3"
                style={{
                  transform: exitOpen ? "translateX(0)" : "translateX(calc(-100% - 12px))",
                  opacity: 1,
                  transition: "transform 420ms var(--ease-out)",
                }}
              >
                <div className="space-y-2">
                  <div className="h-2 w-12 rounded-[2px] bg-foreground/20" />
                  <div className="h-1.5 w-20 rounded-[2px] bg-muted" />
                  <div className="h-1.5 w-16 rounded-[2px] bg-muted" />
                  <div className="h-1.5 w-24 rounded-[2px] bg-muted" />
                </div>
                <div className="h-2 w-14 rounded-[2px] bg-muted" />
              </div>
            </div>

            {/* Right: Subtle exit */}
            <div className="relative h-44 overflow-hidden bg-background p-3">
              <div
                className="flex h-full w-[136px] flex-col justify-between rounded-[8px] border border-[var(--border-strong)] bg-card p-3"
                style={{
                  transform: exitOpen ? "translateX(0)" : "translateX(-65%)",
                  opacity: exitOpen ? 1 : 0,
                  filter: exitOpen ? "blur(0px)" : "blur(4px)",
                  transition:
                    "transform 340ms var(--ease-out), opacity 240ms var(--ease-out), filter 240ms var(--ease-out)",
                }}
              >
                <div className="space-y-2">
                  <div className="h-2 w-12 rounded-[2px] bg-foreground/40" />
                  <div className="h-1.5 w-20 rounded-[2px] bg-muted" />
                  <div className="h-1.5 w-16 rounded-[2px] bg-muted" />
                  <div className="h-1.5 w-24 rounded-[2px] bg-muted" />
                </div>
                <div className="h-2 w-14 rounded-[2px] bg-muted" />
              </div>
            </div>
          </div>

          <ComparisonFooter leftLabel="Full exit" rightLabel="Subtle exit" />
        </div>

        <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div className="border border-border bg-background px-3 py-2 font-mono text-[10px] text-muted-foreground">
            translateX(-100% - 12px) · opacity: 1
          </div>
          <div className="border border-border bg-background px-3 py-2 font-mono text-[10px] text-foreground">
            translateX(-65%) · opacity: 0 · blur(4px)
          </div>
        </div>
      </section>

      {/* 9. Align optically, not geometrically */}
      <section className="portfolio-note-block" aria-labelledby="detail-optical-alignment">
        <div className="portfolio-note-block-heading-row">
          <h2 id="detail-optical-alignment" className="portfolio-note-block-heading text-balance">
            {isFa ? "۹. تراز بصری، نه هندسی" : "9. Align optically, not geometrically"}
          </h2>
        </div>
        <p className="portfolio-note-prose">
          {isFa
            ? "شکل‌های نامتقارن مثل فلش‌ها، مثلث پخش و ستاره‌های پنج‌پر وزن بصری نابرابری دارند. جابه‌جایی‌های کوچک بصری باعث می‌شوند به چشم انسان واقعاً در مرکز قرار بگیرند."
            : "Asymmetric shapes like arrows, play triangles, and five-pointed stars carry uneven visual weight. Small optical nudges make them feel truly centered to the human eye."}
        </p>

        {/* Demo A: Button padding */}
        <div dir="ltr" className="mt-4 overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)]">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--band-warm)] px-3.5 py-2">
            <span className="font-mono text-[11px] text-muted-foreground">A · Button padding</span>
            <CheckboxControl
              checked={showButtonPadding}
              onChange={setShowButtonPadding}
              label="Show Padding"
            />
          </div>
          <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            {/* Geometric 24 / 24 */}
            <div className="flex min-h-[136px] items-center justify-center gap-2 p-6">
              {showButtonPadding ? (
                <span className="border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground tabular-nums">
                  24px
                </span>
              ) : null}
              <div
                className="relative inline-flex h-10 items-center gap-1.5 overflow-hidden rounded-full border border-border bg-background font-sans text-[13px] font-medium text-foreground"
                style={{ paddingLeft: "24px", paddingRight: "24px" }}
              >
                {showButtonPadding ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 bg-ring/25"
                      style={{ width: "24px" }}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 right-0 bg-ring/25"
                      style={{ width: "24px" }}
                    />
                  </>
                ) : null}
                <span>Button</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
              {showButtonPadding ? (
                <span className="border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground tabular-nums">
                  24px
                </span>
              ) : null}
            </div>

            {/* Optical 24 / 20 */}
            <div className="flex min-h-[136px] items-center justify-center gap-2 p-6">
              {showButtonPadding ? (
                <span className="border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-foreground tabular-nums">
                  24px
                </span>
              ) : null}
              <div
                className="relative inline-flex h-10 items-center gap-1.5 overflow-hidden rounded-full border border-[var(--border-strong)] bg-background font-sans text-[13px] font-medium text-foreground"
                style={{ paddingLeft: "24px", paddingRight: "20px" }}
              >
                {showButtonPadding ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 bg-ring/25"
                      style={{ width: "24px" }}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 right-0 bg-ring/25"
                      style={{ width: "20px" }}
                    />
                  </>
                ) : null}
                <span>Button</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
              {showButtonPadding ? (
                <span className="border border-[var(--border-strong)] bg-background px-1.5 py-0.5 font-mono text-[10px] text-foreground tabular-nums">
                  20px
                </span>
              ) : null}
            </div>
          </div>
          <ComparisonFooter leftLabel="Geometric" rightLabel="Optical" />
        </div>

        {/* Demo B: Interactive Play <-> Pause circle */}
        <div dir="ltr" className="mt-4 overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)]">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--band-warm)] px-3.5 py-2">
            <span className="font-mono text-[11px] text-muted-foreground">
              B · Play / Pause (click to toggle)
            </span>
            <CheckboxControl
              checked={showPlayMargin}
              onChange={setShowPlayMargin}
              label="Show Margin"
            />
          </div>
          <div className="grid grid-cols-2 divide-x divide-border">
            {/* Geometric */}
            <div className="flex min-h-[144px] items-center justify-center gap-2.5 p-6">
              {showPlayMargin ? (
                <span className="border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground tabular-nums">
                  0px
                </span>
              ) : null}
              <button
                type="button"
                onClick={toggleMediaIcon}
                aria-label={`Toggle ${mediaIcon === "play" ? "pause" : "play"} (geometric)`}
                className="relative inline-flex h-16 w-16 items-center justify-center rounded-full border border-border bg-background text-foreground hover:border-[var(--border-strong)]"
              >
                {mediaIcon === "play" ? (
                  <Play className="h-6 w-6 fill-current" />
                ) : (
                  <Pause className="h-6 w-6 fill-current" />
                )}
              </button>
              {showPlayMargin ? (
                <span className="border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground tabular-nums">
                  0px
                </span>
              ) : null}
            </div>

            {/* Optical */}
            <div className="flex min-h-[144px] items-center justify-center gap-2.5 p-6">
              {showPlayMargin ? (
                <span
                  className={
                    mediaIcon === "play"
                      ? "border border-[var(--border-strong)] bg-background px-1.5 py-0.5 font-mono text-[10px] text-foreground tabular-nums"
                      : "border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground tabular-nums"
                  }
                >
                  {mediaIcon === "play" ? "4px" : "0px"}
                </span>
              ) : null}
              <button
                type="button"
                onClick={toggleMediaIcon}
                aria-label={`Toggle ${mediaIcon === "play" ? "pause" : "play"} (optical)`}
                className="relative inline-flex h-16 w-16 items-center justify-center rounded-full border border-[var(--border-strong)] bg-background text-foreground hover:bg-muted"
              >
                <span className="relative inline-flex items-center justify-center">
                  {showPlayMargin && mediaIcon === "play" ? (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none inline-block h-6 bg-ring/40"
                      style={{ width: "4px" }}
                    />
                  ) : null}
                  {mediaIcon === "play" ? (
                    <Play
                      className="h-6 w-6 fill-current"
                      style={{ marginLeft: showPlayMargin ? "0px" : "4px" }}
                    />
                  ) : (
                    <Pause className="h-6 w-6 fill-current" />
                  )}
                </span>
              </button>
              {showPlayMargin ? (
                <span className="border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground tabular-nums">
                  0px
                </span>
              ) : null}
            </div>
          </div>
          <ComparisonFooter leftLabel="Geometric" rightLabel="Optical" />
        </div>

        {/* Demo C: 5-pointed Star in rounded square */}
        <div dir="ltr" className="mt-4 overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)]">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--band-warm)] px-3.5 py-2">
            <span className="font-mono text-[11px] text-muted-foreground">C · Star tile</span>
            <CheckboxControl
              checked={showStarMargin}
              onChange={setShowStarMargin}
              label="Show Margin"
            />
          </div>
          <div className="grid grid-cols-2 divide-x divide-border">
            {/* Geometric */}
            <div className="flex min-h-[168px] flex-col items-center justify-center gap-2 p-6">
              {showStarMargin ? (
                <span className="border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground tabular-nums">
                  0px
                </span>
              ) : null}
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-[12px] border border-border bg-background text-foreground">
                <Star className="h-7 w-7 fill-current" />
              </div>
              {showStarMargin ? (
                <span className="border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground tabular-nums">
                  0px
                </span>
              ) : null}
            </div>

            {/* Optical */}
            <div className="flex min-h-[168px] flex-col items-center justify-center gap-2 p-6">
              {showStarMargin ? (
                <span className="border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground tabular-nums">
                  0px
                </span>
              ) : null}
              <div className="inline-flex h-16 w-16 flex-col items-center justify-center rounded-[12px] border border-[var(--border-strong)] bg-background text-foreground">
                <Star
                  className="h-7 w-7 fill-current"
                  style={{ marginBottom: showStarMargin ? "0px" : "2px" }}
                />
                {showStarMargin ? (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none block w-7 bg-ring/45"
                    style={{ height: "2px" }}
                  />
                ) : null}
              </div>
              {showStarMargin ? (
                <span className="border border-[var(--border-strong)] bg-background px-1.5 py-0.5 font-mono text-[10px] text-foreground tabular-nums">
                  2px
                </span>
              ) : null}
            </div>
          </div>
          <ComparisonFooter leftLabel="Geometric" rightLabel="Optical" />
        </div>
      </section>

      {/* 10. Shadows instead of borders */}
      <section className="portfolio-note-block" aria-labelledby="detail-shadows-borders">
        <div className="portfolio-note-block-heading-row">
          <h2 id="detail-shadows-borders" className="portfolio-note-block-heading text-balance">
            {isFa ? "۱۰. سایه به جای خط دور" : "10. Shadows instead of borders"}
          </h2>
        </div>
        <p className="portfolio-note-prose">
          {isFa ? (
            <>
              کادرهای یک‌پیکسلی مات روی پس‌زمینه‌های رنگی تخت و ناهماهنگ به نظر می‌رسند. یک{" "}
              <code>box-shadow</code> چندلایه‌ی نیمه‌شفاف به شکل طبیعی با هر سطحی که زیرش باشد ترکیب می‌شود.
            </>
          ) : (
            <>
              Opaque 1px borders look flat and clash on tinted or colorful surfaces. A multi-layered translucent{" "}
              <code>box-shadow</code> blends naturally with whatever sits behind it.
            </>
          )}
        </p>

        {/* Demo A: Interactive buttons */}
        <div dir="ltr" className="mt-4 overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)]">
          <div
            className={
              showTintedBg
                ? "grid grid-cols-2 divide-x divide-border bg-[#e6edf6] transition-colors dark:bg-[#131b26]"
                : "grid grid-cols-2 divide-x divide-border bg-background transition-colors"
            }
          >
            <div className="flex min-h-[144px] items-center justify-center p-6">
              <button
                type="button"
                className="rounded-[8px] border border-[#d4d4d4] bg-card px-4 py-2 font-sans text-[13px] font-medium text-foreground transition-colors hover:border-[#a3a3a3] dark:border-[#333333] dark:hover:border-[#525252]"
              >
                Button
              </button>
            </div>
            <div className="flex min-h-[144px] items-center justify-center p-6">
              <button
                type="button"
                className="note-detail-shadow-btn rounded-[8px] bg-card px-4 py-2 font-sans text-[13px] font-medium text-foreground"
              >
                Button
              </button>
            </div>
          </div>

          <ComparisonFooter leftLabel="Border" rightLabel="Shadow" />

          <div className="flex items-center justify-center border-t border-border bg-card px-3.5 py-2.5">
            <CheckboxControl
              checked={showTintedBg}
              onChange={setShowTintedBg}
              label="Show background"
            />
          </div>
        </div>

        <CodeBlock
          code={`.button {\n  box-shadow:\n    0px 0px 0px 1px rgba(0, 0, 0, 0.08),\n    0px 1px 2px -1px rgba(0, 0, 0, 0.08),\n    0px 2px 4px 0px rgba(0, 0, 0, 0.06);\n}\n.button:hover {\n  box-shadow:\n    0px 0px 0px 1px rgba(0, 0, 0, 0.14),\n    0px 2px 4px -1px rgba(0, 0, 0, 0.12),\n    0px 4px 10px 0px rgba(0, 0, 0, 0.10);\n}\n.dark .button {\n  box-shadow:\n    0px 0px 0px 1px rgba(255, 255, 255, 0.12),\n    0px 1px 2px -1px rgba(0, 0, 0, 0.45),\n    0px 2px 6px 0px rgba(0, 0, 0, 0.35);\n}`}
        />

        {/* Demo B: Cards over rich backdrop */}
        <div
          className="mt-4 border border-border p-7 sm:p-9"
          style={{
            background:
              "linear-gradient(135deg, #0f172a 0%, #1e1b4b 52%, #172554 100%)",
          }}
        >
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
            {/* Border card */}
            <div className="flex flex-col items-center gap-3">
              <div className="grid w-full max-w-[196px] grid-cols-3 gap-2.5 rounded-[12px] border-2 border-[#cbd5e1] bg-white p-4">
                <div className="aspect-square rounded-[6px] bg-[#e2e8f0]" />
                <div className="aspect-square rounded-full bg-[#cbd5e1]" />
                <div className="aspect-square rounded-[6px] bg-[#e2e8f0]" />
                <div className="aspect-square rounded-full bg-[#cbd5e1]" />
                <div className="aspect-square rounded-[6px] bg-[#e2e8f0]" />
                <div className="aspect-square rounded-full bg-[#cbd5e1]" />
              </div>
              <span className="font-mono text-[11px] text-white/70">× Border</span>
            </div>

            {/* Shadow card */}
            <div className="flex flex-col items-center gap-3">
              <div
                className="grid w-full max-w-[196px] grid-cols-3 gap-2.5 rounded-[12px] bg-white p-4"
                style={{
                  boxShadow:
                    "0px 0px 0px 1px rgba(0, 0, 0, 0.12), 0px 4px 12px -2px rgba(0, 0, 0, 0.35), 0px 12px 28px -4px rgba(0, 0, 0, 0.32)",
                }}
              >
                <div className="aspect-square rounded-[6px] bg-[#e2e8f0]" />
                <div className="aspect-square rounded-full bg-[#cbd5e1]" />
                <div className="aspect-square rounded-[6px] bg-[#e2e8f0]" />
                <div className="aspect-square rounded-full bg-[#cbd5e1]" />
                <div className="aspect-square rounded-[6px] bg-[#e2e8f0]" />
                <div className="aspect-square rounded-full bg-[#cbd5e1]" />
              </div>
              <span className="font-mono text-[11px] text-white">✓ Shadow</span>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Add an outline to images */}
      <section className="portfolio-note-block" aria-labelledby="detail-inset-outline">
        <div className="portfolio-note-block-heading-row">
          <h2 id="detail-inset-outline" className="portfolio-note-block-heading text-balance">
            {isFa ? "۱۱. خط دور ظریف برای تصاویر" : "11. Add an outline to images"}
          </h2>
        </div>
        <p className="portfolio-note-prose">
          {isFa
            ? "تصاویری که لبه‌شان هم‌رنگ پس‌زمینه‌ی صفحه است، در بوم گم می‌شوند. یک خط دور داخلی ۱ پیکسلی نیمه‌شفاف همه‌ی گوشه‌ها را بدون تغییر ابعاد چیدمان محکم نگه می‌دارد."
            : "Images whose edges match the page background melt into the canvas. A subtle 1px translucent inset outline anchors every corner without changing layout dimensions."}
        </p>

        {/* Demo A: Standalone dark-edged artwork */}
        <div dir="ltr" className="mt-4 overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)]">
          <div className="flex min-h-[224px] items-center justify-center bg-background p-6">
            <div
              className={
                showArtworkOutline
                  ? "note-detail-inset-outline h-[160px] w-[160px] overflow-hidden rounded-[12px]"
                  : "h-[160px] w-[160px] overflow-hidden rounded-[12px]"
              }
            >
              <svg
                viewBox="0 0 160 160"
                className="h-full w-full"
                role="img"
                aria-label="Dark night sky landscape specimen"
              >
                <defs>
                  <linearGradient id="night-sky-bg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#070b14" />
                    <stop offset="55%" stopColor="#131c31" />
                    <stop offset="100%" stopColor="#090d16" />
                  </linearGradient>
                </defs>
                <rect width="160" height="160" fill="url(#night-sky-bg)" />
                <circle cx="118" cy="42" r="14" fill="#cbd5e1" opacity="0.88" />
                <circle cx="34" cy="30" r="1.2" fill="#e2e8f0" opacity="0.7" />
                <circle cx="66" cy="22" r="1" fill="#e2e8f0" opacity="0.5" />
                <circle cx="84" cy="46" r="1.2" fill="#e2e8f0" opacity="0.6" />
                <circle cx="48" cy="60" r="1" fill="#e2e8f0" opacity="0.45" />
                <path
                  d="M0 116 L46 84 L92 112 L128 92 L160 114 L160 160 L0 160 Z"
                  fill="#0b1120"
                />
                <path
                  d="M0 132 L60 104 L112 128 L160 116 L160 160 L0 160 Z"
                  fill="#060911"
                />
              </svg>
            </div>
          </div>

          <div className="flex items-center justify-center border-t border-border bg-card px-3.5 py-2.5">
            <CheckboxControl
              checked={showArtworkOutline}
              onChange={setShowArtworkOutline}
              label="Show border"
            />
          </div>
        </div>

        <CodeBlock
          code={`img {\n  outline: 1px solid rgba(0, 0, 0, 0.1);\n  outline-offset: -1px;\n}`}
        />

        {/* Demo B: 8-step dark-to-light spectrum bar */}
        <div dir="ltr" className="mt-4 overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)]">
          <div className="flex min-h-[196px] items-center justify-center bg-background p-6">
            <div
              className={
                showSpectrumOutline
                  ? "note-detail-inset-outline grid h-[120px] w-full max-w-[280px] grid-cols-8 overflow-hidden rounded-[12px]"
                  : "grid h-[120px] w-full max-w-[280px] grid-cols-8 overflow-hidden rounded-[12px]"
              }
              role="img"
              aria-label="8-step dark to light spectrum bar"
            >
              {SPECTRUM_STEPS.map((hex) => (
                <div key={hex} style={{ backgroundColor: hex }} />
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center border-t border-border bg-card px-3.5 py-2.5">
            <CheckboxControl
              checked={showSpectrumOutline}
              onChange={setShowSpectrumOutline}
              label="Show border"
            />
          </div>
        </div>
      </section>

      {/* 12. Quick reference */}
      <section className="portfolio-note-block" aria-labelledby="detail-quick-reference">
        <div className="portfolio-note-block-heading-row">
          <h2 id="detail-quick-reference" className="portfolio-note-block-heading text-balance">
            {isFa ? "۱۲. مرجع سریع" : "12. Quick reference"}
          </h2>
        </div>
        <dl className="portfolio-note-rules">
          {(isFa ? CRAFT_RULES_FA : CRAFT_RULES).map((rule) => (
            <div key={rule.term} className="portfolio-note-rule">
              <dt>{rule.term}</dt>
              <dd>{rule.spec}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
