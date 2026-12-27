"use client";

import { useState } from "react";

import { useNoteLocale } from "@/components/note-locale-provider";

type ScalePresetId = "1.125" | "1.250" | "1.414";

type ScalePreset = {
  id: ScalePresetId;
  ratio: number;
  name: string;
  verdict: string;
};

type ScaleStep = {
  id: string;
  role: string;
  power: number;
  sample: string;
  weight: number;
  lineHeight: number;
  tracking: string;
};

type SpacingMode = "asymmetric" | "equal";

type SpacingPreset = {
  id: SpacingMode;
  label: string;
  above: number;
  below: number;
  diagnosis: string;
};

type MeasurePresetId = "cramped" | "editorial" | "wide";

type MeasurePreset = {
  id: MeasurePresetId;
  label: string;
  measureCh: number;
  lineHeight: number;
  diagnosis: string;
};

type TierSpec = {
  tier: string;
  spec: string;
};

const BASE_FONT_PX = 16;

const scalePresets: ScalePreset[] = [
  {
    id: "1.125",
    ratio: 1.125,
    name: "Major Second",
    verdict: "Too flat",
  },
  {
    id: "1.250",
    ratio: 1.25,
    name: "Major Third",
    verdict: "Editorial",
  },
  {
    id: "1.414",
    ratio: 1.414,
    name: "Augmented Fourth",
    verdict: "Magazine",
  },
];

const scaleSteps: ScaleStep[] = [
  {
    id: "h1",
    role: "H1",
    power: 3,
    sample: "Editorial rhythm in six tiers",
    weight: 600,
    lineHeight: 1.12,
    tracking: "-0.03em",
  },
  {
    id: "h2",
    role: "H2",
    power: 2,
    sample: "Section break with clear weight",
    weight: 600,
    lineHeight: 1.22,
    tracking: "-0.02em",
  },
  {
    id: "h3",
    role: "H3",
    power: 1,
    sample: "Subhead anchored to its paragraph",
    weight: 500,
    lineHeight: 1.3,
    tracking: "-0.015em",
  },
  {
    id: "body",
    role: "Body",
    power: 0,
    sample: "Calm body copy holds the page together.",
    weight: 400,
    lineHeight: 1.6,
    tracking: "0em",
  },
  {
    id: "meta",
    role: "Meta",
    power: -1,
    sample: "DEC 20 · 4 MIN READ",
    weight: 400,
    lineHeight: 1.4,
    tracking: "0.06em",
  },
];

const spacingPresets: SpacingPreset[] = [
  {
    id: "equal",
    label: "Equal 16px / 16px",
    above: 16,
    below: 16,
    diagnosis: "The subhead floats equidistant between paragraphs, breaking group ownership.",
  },
  {
    id: "asymmetric",
    label: "Asymmetric 28px / 8px",
    above: 28,
    below: 8,
    diagnosis: "3.5× more space above than below locks the heading to the paragraph it introduces.",
  },
];

const measurePresets: MeasurePreset[] = [
  {
    id: "cramped",
    label: "Cramped · 34ch / 1.25",
    measureCh: 34,
    lineHeight: 1.25,
    diagnosis: "Short lines force constant eye returns and tight leading makes lines collide.",
  },
  {
    id: "editorial",
    label: "Editorial · 62ch / 1.6",
    measureCh: 62,
    lineHeight: 1.6,
    diagnosis: "Inside the 45–75 character comfort zone with open vertical rhythm.",
  },
  {
    id: "wide",
    label: "Too wide · 92ch / 1.35",
    measureCh: 92,
    lineHeight: 1.35,
    diagnosis: "Long lines make the eye lose its place on the return sweep to the next line.",
  },
];

const tierSpecs: TierSpec[] = [
  {
    tier: "Kicker",
    spec: "font-size: 0.6875rem (11px) · line-height: 1.4 · letter-spacing: 0.08em · weight: 500 · uppercase",
  },
  {
    tier: "Headline",
    spec: "font-size: 2rem–2.25rem (32–36px) · line-height: 1.12 · letter-spacing: −0.03em · weight: 600 · text-wrap: balance",
  },
  {
    tier: "Dek",
    spec: "font-size: 0.9375rem–1rem (15–16px) · line-height: 1.5 · letter-spacing: −0.01em · weight: 400 · muted value · max-width: 60ch",
  },
  {
    tier: "Byline",
    spec: "font-size: 0.75rem (12px) · line-height: 1.4 · letter-spacing: 0.01em · weight: 400 · font-variant-numeric: tabular-nums",
  },
  {
    tier: "Body",
    spec: "font-size: 0.9375rem–1rem (15–16px) · line-height: 1.55–1.62 · letter-spacing: 0em · weight: 400 · max-width: 62ch–66ch",
  },
  {
    tier: "Pull quote",
    spec: "font-size: 1rem–1.125rem (16–18px) · line-height: 1.45 · letter-spacing: −0.015em · weight: 500 · 2px left rule · max-width: 48ch",
  },
];

const toggleButtonBase =
  "rounded-full border px-3 py-1.5 font-sans text-type-caption font-medium leading-[1.2] tabular-nums shadow-[var(--shadow-xs)] transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function getToggleClass(active: boolean) {
  return active
    ? `${toggleButtonBase} border-primary bg-primary text-primary-foreground`
    : `${toggleButtonBase} border-border bg-card text-muted-foreground hover:border-[var(--border-strong)] hover:text-foreground`;
}

export function EditorialHierarchySection() {
  const { isFa } = useNoteLocale();
  const [showAnatomy, setShowAnatomy] = useState(false);
  const [scaleId, setScaleId] = useState<ScalePresetId>("1.250");
  const [spacingMode, setSpacingMode] = useState<SpacingMode>("asymmetric");
  const [measureId, setMeasureId] = useState<MeasurePresetId>("editorial");

  const activeScale = scalePresets.find((preset) => preset.id === scaleId) ?? scalePresets[1];
  const activeSpacing =
    spacingPresets.find((preset) => preset.id === spacingMode) ?? spacingPresets[1];
  const activeMeasure =
    measurePresets.find((preset) => preset.id === measureId) ?? measurePresets[1];

  const maxStepPx = BASE_FONT_PX * Math.pow(activeScale.ratio, 3);

  const spacingDiagnosisFa: Record<SpacingMode, string> = {
    equal: "زیرتیتر دقیقاً وسط دو پاراگراف معلق می‌ماند و مشخص نیست به کدام‌یک تعلق دارد.",
    asymmetric: "فاصله‌ی ۳٫۵ برابری در بالا نسبت به پایین، تیتر را به پاراگراف زیرش قفل می‌کند.",
  };

  const measureDiagnosisFa: Record<MeasurePresetId, string> = {
    cramped: "خطوط کوتاه چشم را مدام برمی‌گردانند و فاصله‌ی کم خطوط باعث برخورد سطرها می‌شود.",
    editorial: "در محدوده‌ی راحت ۴۵ تا ۷۵ کاراکتر با ریتم عمودی باز.",
    wide: "خطوط بلند باعث می‌شوند چشم هنگام برگشت به سطر بعد جایش را گم کند.",
  };

  const tierNamesFa: Record<string, string> = {
    Kicker: "روتیتر (Kicker)",
    Headline: "تیتر اصلی (H1)",
    Dek: "زیرتیتر (Dek)",
    Byline: "خط نویسنده (Byline)",
    Body: "متن بدنه (Body)",
    "Pull quote": "نقل‌قول برجسته",
  };

  return (
    <div>
      <section className="portfolio-note-block" aria-labelledby="hierarchy-anatomy">
        <div className="portfolio-note-block-heading-row">
          <h2 id="hierarchy-anatomy" className="portfolio-note-block-heading text-balance">
            {isFa ? "۱. ساختار شش‌لایه‌ی صفحه‌ی تحریریه" : "1. Six-tier editorial anatomy"}
          </h2>
          <div className="inline-flex flex-wrap gap-1.5" role="group" aria-label="Anatomy overlay mode" dir="ltr">
            <button
              type="button"
              aria-pressed={!showAnatomy}
              onClick={() => setShowAnatomy(false)}
              className={getToggleClass(!showAnatomy)}
            >
              {isFa ? "نمای ساده" : "Clean view"}
            </button>
            <button
              type="button"
              aria-pressed={showAnatomy}
              onClick={() => setShowAnatomy(true)}
              className={getToggleClass(showAnatomy)}
            >
              {isFa ? "نمایش آناتومی" : "Show anatomy"}
            </button>
          </div>
        </div>
        <p className="portfolio-note-prose">
          {isFa
            ? "یک صفحه‌ی تحریریه محتوا را به شش نقش متنی مجزا تقسیم می‌کند. هر لایه پیش از اینکه چشم پایین‌تر برود به یک پرسش خواننده پاسخ می‌دهد."
            : "An editorial page separates content into six distinct text roles. Each tier answers one reader question before the eye moves down."}
        </p>

        <div dir="ltr" className="mt-4 overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)] p-5 sm:p-6">
          <div className="flex flex-col gap-3">
            <div
              className={
                showAnatomy
                  ? "border border-dashed border-muted-foreground/50 bg-background/70 p-2.5"
                  : ""
              }
            >
              {showAnatomy ? (
                <div className="mb-1.5 font-mono text-[10px] leading-[1.3] tracking-[0.06em] text-muted-foreground tabular-nums">
                  KICKER · 11px · +0.08em
                </div>
              ) : null}
              <p className="font-mono text-[11px] font-medium uppercase leading-[1.4] tracking-[0.08em] text-muted-foreground">
                Field notes
              </p>
            </div>

            <div
              className={
                showAnatomy
                  ? "border border-dashed border-muted-foreground/50 bg-background/70 p-2.5"
                  : ""
              }
            >
              {showAnatomy ? (
                <div className="mb-1.5 font-mono text-[10px] leading-[1.3] tracking-[0.06em] text-muted-foreground tabular-nums">
                  H1 · 32px · 1.12 · −0.03em
                </div>
              ) : null}
              <h3 className="text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] text-foreground text-balance">
                Why quiet grids read faster
              </h3>
            </div>

            <div
              className={
                showAnatomy
                  ? "border border-dashed border-muted-foreground/50 bg-background/70 p-2.5"
                  : ""
              }
            >
              {showAnatomy ? (
                <div className="mb-1.5 font-mono text-[10px] leading-[1.3] tracking-[0.06em] text-muted-foreground tabular-nums">
                  DEK · 15px · 1.5
                </div>
              ) : null}
              <p className="max-w-[60ch] text-[15px] font-normal leading-[1.5] tracking-[-0.01em] text-muted-foreground text-pretty">
                Hierarchy turns a wall of words into an entry point, a scan path, and a calm reading rhythm.
              </p>
            </div>

            <div
              className={
                showAnatomy
                  ? "border border-dashed border-muted-foreground/50 bg-background/70 p-2.5"
                  : "border-b border-[var(--border-subtle)] pb-3"
              }
            >
              {showAnatomy ? (
                <div className="mb-1.5 font-mono text-[10px] leading-[1.3] tracking-[0.06em] text-muted-foreground tabular-nums">
                  BYLINE · 12px · tnum
                </div>
              ) : null}
              <p className="font-mono text-[12px] font-normal leading-[1.4] text-muted-foreground tabular-nums">
                By Maya Lin · Dec 20 · 4 min read
              </p>
            </div>

            <div
              className={
                showAnatomy
                  ? "border border-dashed border-muted-foreground/50 bg-background/70 p-2.5"
                  : "pt-1"
              }
            >
              {showAnatomy ? (
                <div className="mb-1.5 font-mono text-[10px] leading-[1.3] tracking-[0.06em] text-muted-foreground tabular-nums">
                  BODY · 15px · 1.62 · 62ch
                </div>
              ) : null}
              <p className="max-w-[62ch] text-[15px] font-normal leading-[1.62] text-foreground/90 text-pretty">
                Readers rarely start at sentence one. They scan the kicker for context, weigh the headline, test the dek for scope, and check the byline before committing to body copy.
              </p>
            </div>

            <div
              className={
                showAnatomy
                  ? "border border-dashed border-muted-foreground/50 bg-background/70 p-2.5"
                  : "pt-1"
              }
            >
              {showAnatomy ? (
                <div className="mb-1.5 font-mono text-[10px] leading-[1.3] tracking-[0.06em] text-muted-foreground tabular-nums">
                  PULL QUOTE · 16px · border-l
                </div>
              ) : null}
              <blockquote className="max-w-[48ch] border-l-2 border-foreground pl-3.5 text-[16px] font-medium leading-[1.45] tracking-[-0.015em] text-foreground text-pretty">
                “Space above a heading belongs to the gap. Space below belongs to the text.”
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      <section className="portfolio-note-block" aria-labelledby="hierarchy-signals">
        <h2 id="hierarchy-signals" className="portfolio-note-block-heading text-balance">
          {isFa ? "۲. صرفه‌جویی در نشانه‌ها" : "2. Economy of signals"}
        </h2>
        <p className="portfolio-note-prose">
          {isFa
            ? "لایه‌های مجاور را با دو یا سه نشانه (از میان اندازه، وزن، تیرگی، حالت حروف یا فاصله) از هم جدا کن. تغییر هم‌زمان همه‌ی ویژگی‌ها فقط شلوغی اضافه می‌کند."
            : "Separate adjacent tiers with two or three cues from size, weight, value, case, or space. Changing every property at once adds noise."}
        </p>

        <div dir="ltr" className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)]">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--band-warm)] px-3.5 py-2 font-mono text-[11px] tabular-nums">
              <span className="text-foreground">Noisy</span>
              <span className="text-muted-foreground">6 cues</span>
            </div>
            <div className="flex flex-1 flex-col p-4">
              <p className="font-mono text-[11px] font-bold uppercase italic underline leading-[1.2] tracking-[0.16em] text-foreground">
                Quarterly Essay
              </p>
              <h3 className="mt-0.5 text-[21px] font-bold uppercase italic underline leading-[1.08] tracking-[0.08em] text-foreground">
                Grid Systems In Print
              </h3>
              <p className="mt-0.5 text-[13px] font-semibold italic leading-[1.35] text-foreground">
                Why tight margins, bold italics, and underlines fight for the same attention.
              </p>
              <p className="mt-auto pt-3 font-mono text-[11px] leading-[1.4] text-muted-foreground">
                All caps + italic + underline + bold + wide tracking + colliding spacing.
              </p>
            </div>
          </div>

          <div className="flex flex-col border border-[var(--border-strong)] bg-card">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--band-warm)] px-3.5 py-2 font-mono text-[11px] tabular-nums">
              <span className="text-foreground">Restrained</span>
              <span className="text-muted-foreground">3 cues</span>
            </div>
            <div className="flex flex-1 flex-col p-4">
              <p className="font-mono text-[11px] font-medium uppercase leading-[1.4] tracking-[0.08em] text-muted-foreground">
                Quarterly essay
              </p>
              <h3 className="mt-1.5 text-[22px] font-semibold leading-[1.18] tracking-[-0.025em] text-foreground text-balance">
                Grid systems in print
              </h3>
              <p className="mt-2 text-[15px] font-normal leading-[1.52] text-muted-foreground text-pretty">
                Size, weight, and muted value separate three tiers with zero decorative clutter.
              </p>
              <p className="mt-auto pt-3 font-mono text-[11px] leading-[1.4] text-muted-foreground">
                Size + weight + gray value only, with steady vertical rhythm.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="portfolio-note-block" aria-labelledby="hierarchy-scale">
        <div className="portfolio-note-block-heading-row">
          <h2 id="hierarchy-scale" className="portfolio-note-block-heading text-balance">
            {isFa ? "۳. ساختن با مقیاس ماژولار" : "3. Compose with a modular scale"}
          </h2>
          <span dir="ltr" className="font-mono text-[11px] text-muted-foreground tabular-nums">
            Base {BASE_FONT_PX}px · {activeScale.ratio.toFixed(3)}×
          </span>
        </div>
        <p className="portfolio-note-prose">
          {isFa
            ? "یک اندازه‌ی پایه برای متن بدنه انتخاب کن (۱۶ پیکسل) و آن را در یک نسبت ثابت ضرب کن تا همه‌ی پله‌ها حساب‌شده به نظر برسند. نسبت‌های کوچک کنتراست را تخت می‌کنند و نسبت‌های بزرگ‌تر به درد صفحه‌های مجله‌ای می‌خورند."
            : "Pick one base body size (16px) and multiply by a single ratio so every step feels intentional. Smaller ratios flatten contrast while larger ratios suit magazine display pages."}
        </p>

        <div dir="ltr" className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Modular scale ratio">
          {scalePresets.map((preset) => (
            <button
              key={preset.id}
              type="button"
              aria-pressed={preset.id === scaleId}
              onClick={() => setScaleId(preset.id)}
              className={getToggleClass(preset.id === scaleId)}
            >
              {preset.id} · {preset.name} ({preset.verdict})
            </button>
          ))}
        </div>

        <div dir="ltr" className="mt-3 overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)]">
          {scaleSteps.map((step) => {
            const rawPx = BASE_FONT_PX * Math.pow(activeScale.ratio, step.power);
            const displayPx = Math.round(rawPx * 10) / 10;
            const remValue = rawPx / 16;
            const multiplier = Math.pow(activeScale.ratio, step.power);
            const barWidthPct = Math.max(12, Math.round((rawPx / maxStepPx) * 100));

            return (
              <div
                key={step.id}
                className="border-t border-border px-4 py-3 first:border-t-0"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] leading-[1.3] tabular-nums">
                  <span className="font-mono font-medium text-foreground">{step.role}</span>
                  <span className="text-muted-foreground">
                    {displayPx.toFixed(1)}px · {remValue.toFixed(2)}rem · {multiplier.toFixed(2)}×
                  </span>
                </div>
                <div className="mt-2 h-1 w-full bg-muted">
                  <div
                    className="h-full bg-foreground transition-[width] duration-150"
                    style={{ width: `${barWidthPct}%` }}
                  />
                </div>
                <p
                  className="mt-2 overflow-hidden text-foreground"
                  style={{
                    fontSize: `${Math.min(rawPx, 42).toFixed(1)}px`,
                    fontWeight: step.weight,
                    lineHeight: step.lineHeight,
                    letterSpacing: step.tracking,
                  }}
                >
                  {step.sample}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="portfolio-note-block" aria-labelledby="hierarchy-spacing">
        <div className="portfolio-note-block-heading-row">
          <h2 id="hierarchy-spacing" className="portfolio-note-block-heading text-balance">
            {isFa ? "۴. فاصله‌گذاری نامتقارن تیترها" : "4. Asymmetric heading spacing"}
          </h2>
          <div dir="ltr" className="inline-flex flex-wrap gap-1.5" role="group" aria-label="Heading spacing ratio">
            {spacingPresets.map((preset) => (
              <button
                key={preset.id}
                type="button"
                aria-pressed={preset.id === spacingMode}
                onClick={() => setSpacingMode(preset.id)}
                className={getToggleClass(preset.id === spacingMode)}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
        <p className="portfolio-note-prose">
          {isFa
            ? "به زیرتیترها ۱٫۵ تا ۲ برابر فضای بیشتری در بالا نسبت به پایین بده. مجاورت پیش از خواندن حتی یک کلمه به خواننده می‌گوید تیتر متعلق به کدام پاراگراف است."
            : "Give subheads 1.5×–2× more space above than below. Proximity tells the reader which paragraph a heading owns before they read a word."}
        </p>

        <div dir="ltr" className="mt-4 overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)] p-5">
          <p className="max-w-[60ch] text-[15px] font-normal leading-[1.6] text-muted-foreground text-pretty">
            Body paragraphs establish a steady baseline cadence. When a section ends, the reader needs a clear visual pause before the next topic begins.
          </p>

          <div className="flex items-center gap-3">
            <div
              className="flex-1 border-y border-dashed border-muted-foreground/50 bg-muted/70"
              style={{ height: `${activeSpacing.above}px` }}
            />
            <span className="w-24 shrink-0 text-right font-mono text-[10px] leading-[1.2] text-muted-foreground tabular-nums">
              {activeSpacing.above}px above
            </span>
          </div>

          <h3 className="text-[17px] font-semibold leading-[1.25] tracking-[-0.015em] text-foreground text-balance">
            Group ownership comes from proximity
          </h3>

          <div className="flex items-center gap-3">
            <div
              className="flex-1 border-y border-dashed border-muted-foreground/50 bg-muted/70"
              style={{ height: `${activeSpacing.below}px` }}
            />
            <span className="w-24 shrink-0 text-right font-mono text-[10px] leading-[1.2] text-muted-foreground tabular-nums">
              {activeSpacing.below}px below
            </span>
          </div>

          <p className="max-w-[60ch] text-[15px] font-normal leading-[1.6] text-muted-foreground text-pretty">
            Pulling the subhead close to its opening paragraph binds the pair into one scannable unit. The wider gap above cleanly separates it from the previous thought.
          </p>

          <p
            dir={isFa ? "rtl" : "ltr"}
            className={
              isFa
                ? "mt-4 border-t border-[var(--border-subtle)] pt-3 text-[13px] leading-[1.7] text-foreground"
                : "mt-4 border-t border-[var(--border-subtle)] pt-3 font-mono text-[11px] leading-[1.45] text-foreground tabular-nums"
            }
          >
            {isFa ? spacingDiagnosisFa[activeSpacing.id] : activeSpacing.diagnosis}
          </p>
        </div>
      </section>

      <section className="portfolio-note-block" aria-labelledby="hierarchy-measure">
        <h2 id="hierarchy-measure" className="portfolio-note-block-heading text-balance">
          {isFa ? "۵. طول خط و فاصله‌ی خطوط از بدنه محافظت می‌کنند" : "5. Measure and leading protect the body"}
        </h2>
        <p className="portfolio-note-prose">
          {isFa
            ? "طول خط متن بدنه را بین ۴۵ تا ۷۵ کاراکتر (ایده‌آل ۶۶ کاراکتر) و فاصله‌ی خطوط بدون واحد را در لاتین ۱٫۵ تا ۱٫۶ (و در فارسی ۱٫۸ تا ۱٫۹) نگه دار. ستون‌های پهن و خطوط فشرده چشم را خسته می‌کنند، حتی اگر تیترها دقیق باشند."
            : "Keep body copy between 45–75 characters per line (66ch ideal) with unitless line-height between 1.5–1.6. Wide columns and tight leading fatigue the eye even when headings are sharp."}
        </p>

        <div dir="ltr" className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Measure and leading presets">
          {measurePresets.map((preset) => (
            <button
              key={preset.id}
              type="button"
              aria-pressed={preset.id === measureId}
              onClick={() => setMeasureId(preset.id)}
              className={getToggleClass(preset.id === measureId)}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div dir="ltr" className="mt-3 overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--band-warm)] px-4 py-2 font-mono text-[11px] leading-[1.3] tabular-nums">
            <span className="text-foreground">
              max-width: {activeMeasure.measureCh}ch · line-height: {activeMeasure.lineHeight}
            </span>
            <span className="text-muted-foreground">{activeMeasure.id}</span>
          </div>

          <div className="overflow-x-auto p-4 sm:p-5">
            <p
              className="border-r border-dashed border-muted-foreground/50 pr-3 text-[15px] font-normal text-foreground/90 text-pretty"
              style={{
                maxWidth: `${activeMeasure.measureCh}ch`,
                minWidth: activeMeasure.measureCh > 75 ? "72ch" : undefined,
                lineHeight: activeMeasure.lineHeight,
              }}
            >
              Typographic hierarchy fails if the body column is hard to read. When lines stay near sixty to sixty-six characters, each horizontal sweep finishes smoothly and the eye lands on the next line without hesitation. Too narrow chops every phrase in half; too wide makes readers re-read the same line twice.
            </p>
          </div>

          <div
            dir={isFa ? "rtl" : "ltr"}
            className={
              isFa
                ? "border-t border-[var(--border-subtle)] px-4 py-2.5 text-[13px] leading-[1.7] text-muted-foreground"
                : "border-t border-[var(--border-subtle)] px-4 py-2.5 font-mono text-[11px] leading-[1.45] text-muted-foreground"
            }
          >
            {isFa ? measureDiagnosisFa[activeMeasure.id] : activeMeasure.diagnosis}
          </div>
        </div>
      </section>

      <section className="portfolio-note-block" aria-labelledby="hierarchy-spec-sheet">
        <h2 id="hierarchy-spec-sheet" className="portfolio-note-block-heading text-balance">
          {isFa ? "۶. برگه‌ی تقلب لایه‌های تحریریه" : "6. Editorial tier cheat sheet"}
        </h2>
        <p className="portfolio-note-prose">
          {isFa
            ? "مقادیر شروع برای یک ستون تحریریه با یک فونت در وب. اول اندازه‌ی پایه را تنظیم کن و بعد نسبت‌ها را ثابت نگه دار."
            : "Starting values for a single-sans editorial column on the web. Adjust the base size first, then keep the ratios steady."}
        </p>

        <dl className="portfolio-note-rules">
          {tierSpecs.map((item) => (
            <div key={item.tier} className="portfolio-note-rule">
              <dt>{isFa ? (tierNamesFa[item.tier] ?? item.tier) : item.tier}</dt>
              <dd dir="ltr" className="font-mono text-[12px] tabular-nums">{item.spec}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
