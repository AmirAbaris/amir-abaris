"use client";

import { useState } from "react";

import { useNoteLocale } from "@/components/note-locale-provider";

type HsbColor = {
  h: number;
  s: number;
  b: number;
};

type ThemePresetId = "blue" | "teal" | "coral" | "green";

type ThemePreset = {
  id: ThemePresetId;
  label: string;
  base: HsbColor;
};

type ShadowExampleId = "coral" | "teal" | "blue";

type ShadowExample = {
  id: ShadowExampleId;
  label: string;
  surface: string;
  base: HsbColor;
  darkerRule: HsbColor;
  blackOverlay: HsbColor;
  hueNote: string;
};

type RuleSpec = {
  term: string;
  spec: string;
};

const themePresets: ThemePreset[] = [
  { id: "blue", label: "Facebook Blue", base: { h: 221, s: 64, b: 64 } },
  { id: "teal", label: "Surf Teal", base: { h: 194, s: 72, b: 74 } },
  { id: "coral", label: "Coral Wall", base: { h: 21, s: 66, b: 86 } },
  { id: "green", label: "Harvest Green", base: { h: 122, s: 62, b: 68 } },
];

const shadowExamples: ShadowExample[] = [
  {
    id: "blue",
    label: "Search bar (Blue)",
    surface: "App header + recessed search input",
    base: { h: 221, s: 64, b: 64 },
    darkerRule: { h: 222, s: 74, b: 44 },
    blackOverlay: { h: 221, s: 64, b: 44 },
    hueNote: "H shifts +1° toward Blue (240°); S rises +10%, B drops −20%.",
  },
  {
    id: "coral",
    label: "Sunlit wall (Coral)",
    surface: "Direct sunlight vs cast shadow",
    base: { h: 21, s: 62, b: 86 },
    darkerRule: { h: 12, s: 76, b: 60 },
    blackOverlay: { h: 21, s: 62, b: 60 },
    hueNote: "H shifts −9° down toward Red (0°), the nearest luminosity minimum.",
  },
  {
    id: "teal",
    label: "Cuba wall (Teal)",
    surface: "Lit plaster vs doorway shadow",
    base: { h: 194, s: 66, b: 78 },
    darkerRule: { h: 206, s: 80, b: 50 },
    blackOverlay: { h: 194, s: 66, b: 50 },
    hueNote: "H shifts +12° up toward Blue (240°), the nearest luminosity minimum.",
  },
];

const colorRules: RuleSpec[] = [
  {
    term: "Base color",
    spec: "Start with 1 theme hue. Derive tints, shades, borders, and states instead of picking 5 unrelated colors.",
  },
  {
    term: "HSB model",
    spec: "Hue (0–360° pigment) · Saturation (0–100% richness) · Brightness (0–100% light). Easier to tweak predictably than RGB/Hex.",
  },
  {
    term: "Darker variation",
    spec: "Brightness ↓ + Saturation ↑ (and optionally shift Hue toward nearest RGB minimum: 0°, 120°, or 240°).",
  },
  {
    term: "Lighter variation",
    spec: "Brightness ↑ + Saturation ↓ (heading toward white: S 0%, B 100%; optionally shift Hue toward CMY: 60°, 180°, or 300°).",
  },
  {
    term: "Lighter shortcut",
    spec: "In Figma/CSS: lower opacity on a white background, or place a translucent white layer over the base color.",
  },
  {
    term: "Why not black?",
    spec: "Adding a black overlay only drops Brightness (B ↓) without raising Saturation — the result looks flat and muddy.",
  },
  {
    term: "Luminosity",
    spec: "Perceived lightness of a hue at full S & B. Peaks at Yellow (60°), Cyan (180°), Magenta (300°); valleys at Red (0°), Green (120°), Blue (240°).",
  },
];

const colorRulesFa: typeof colorRules = [
  {
    term: "رنگ پایه",
    spec: "با یک رنگ اصلی شروع کن. به‌جای انتخاب پنج رنگ بی‌ربط، سایه‌ها، پس‌زمینه‌های روشن، کادرها و وضعیت‌ها را از همان بساز.",
  },
  {
    term: "مدل HSB",
    spec: "فام (۰ تا ۳۶۰ درجه)، اشباع (۰ تا ۱۰۰ درصد غلظت) و روشنایی (۰ تا ۱۰۰ درصد نور). تنظیمش بسیار قابل‌پیش‌بینی‌تر از RGB و Hex است.",
  },
  {
    term: "نسخه‌ی تیره‌تر",
    spec: "روشنایی پایین + اشباع بالا (و در صورت نیاز حرکت فام به سمت نزدیک‌ترین کمینه‌ی RGB یعنی ۰، ۱۲۰ یا ۲۴۰ درجه).",
  },
  {
    term: "نسخه‌ی روشن‌تر",
    spec: "روشنایی بالا + اشباع پایین (به سمت سفید: اشباع ۰٪ و روشنایی ۱۰۰٪؛ و در صورت نیاز حرکت فام به سمت ۶۰، ۱۸۰ یا ۳۰۰ درجه).",
  },
  {
    term: "میان‌بر روشن‌تر کردن",
    spec: "در فیگما یا CSS، شفافیت رنگ را روی پس‌زمینه‌ی سفید کم کن یا یک لایه‌ی سفید نیمه‌شفاف روی رنگ پایه بگذار.",
  },
  {
    term: "چرا نه لایه‌ی مشکی؟",
    spec: "اضافه کردن لایه‌ی مشکی فقط روشنایی را کم می‌کند و اشباع را بالا نمی‌برد؛ نتیجه تخت و کدر می‌شود.",
  },
  {
    term: "درخشندگی (Luminosity)",
    spec: "میزان روشنایی ادراکی هر فام در اشباع و روشنایی کامل. قله‌ها در زرد (۶۰°)، فیروزه‌ای (۱۸۰°) و سرخابی (۳۰۰°) و دره‌ها در قرمز (۰°)، سبز (۱۲۰°) و آبی (۲۴۰°) هستند.",
  },
];

const toggleButtonBase =
  "rounded-full border px-3 py-1.5 font-sans text-type-caption font-medium leading-[1.2] tabular-nums shadow-[var(--shadow-xs)] transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function getToggleClass(active: boolean) {
  return active
    ? `${toggleButtonBase} border-primary bg-primary text-primary-foreground`
    : `${toggleButtonBase} border-border bg-card text-muted-foreground hover:border-[var(--border-strong)] hover:text-foreground`;
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function hsbToRgb({ h, s, b }: HsbColor): [number, number, number] {
  const hue = ((h % 360) + 360) % 360;
  const sat = clamp(s, 0, 100) / 100;
  const val = clamp(b, 0, 100) / 100;
  const c = val * sat;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = val - c;

  let r = 0;
  let g = 0;
  let bl = 0;
  if (hue < 60) [r, g, bl] = [c, x, 0];
  else if (hue < 120) [r, g, bl] = [x, c, 0];
  else if (hue < 180) [r, g, bl] = [0, c, x];
  else if (hue < 240) [r, g, bl] = [0, x, c];
  else if (hue < 300) [r, g, bl] = [x, 0, c];
  else [r, g, bl] = [c, 0, x];

  return [
    Math.round((r + m) * 255),
    Math.round((g + m) * 255),
    Math.round((bl + m) * 255),
  ];
}

function hsbToHex(color: HsbColor): string {
  const [r, g, bl] = hsbToRgb(color);
  const toHex = (n: number) => n.toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(bl)}`.toUpperCase();
}

function getReadableTextColor(color: HsbColor): string {
  const [r, g, bl] = hsbToRgb(color);
  // WCAG relative luminance approximation for crisp label contrast
  const perceived = (0.299 * r + 0.587 * g + 0.114 * bl) / 255;
  return perceived > 0.62 ? "#111111" : "#FAFAFA";
}

function formatHsb({ h, s, b }: HsbColor) {
  return `H ${Math.round(h)}° · S ${Math.round(s)}% · B ${Math.round(b)}%`;
}

function shiftHueToward(h: number, targets: number[], amount: number): number {
  let bestDelta = 360;
  for (const target of targets) {
    const delta = ((target - h + 540) % 360) - 180;
    if (Math.abs(delta) < Math.abs(bestDelta)) {
      bestDelta = delta;
    }
  }
  const step = Math.sign(bestDelta) * Math.min(Math.abs(bestDelta), amount);
  return (((h + step) % 360) + 360) % 360;
}

function buildVariationRamp(base: HsbColor) {
  const lightest: HsbColor = {
    h: shiftHueToward(base.h, [60, 180, 300], 6),
    s: clamp(Math.round(base.s * 0.16), 6, 18),
    b: 98,
  };
  const lighter: HsbColor = {
    h: shiftHueToward(base.h, [60, 180, 300], 4),
    s: clamp(base.s - 24, 18, 90),
    b: clamp(base.b + 16, 70, 98),
  };
  const darker: HsbColor = {
    h: shiftHueToward(base.h, [0, 120, 240], 4),
    s: clamp(base.s + 12, 20, 96),
    b: clamp(base.b - 18, 22, 85),
  };
  const darkest: HsbColor = {
    h: shiftHueToward(base.h, [0, 120, 240], 8),
    s: clamp(base.s + 20, 30, 98),
    b: clamp(base.b - 34, 14, 65),
  };

  return [
    { role: "Lightest", use: "Tint bg", color: lightest },
    { role: "Lighter", use: "Hover / border", color: lighter },
    { role: "Base", use: "Primary", color: base },
    { role: "Darker", use: "Input / active", color: darker },
    { role: "Darkest", use: "Text / shadow", color: darkest },
  ];
}

// Perceived luminance wave points for 0°..360° (every 30°)
const luminosityPoints: Array<{ deg: number; lum: number; label?: string; kind?: "min" | "max" }> = [
  { deg: 0, lum: 21, label: "Red 0°", kind: "min" },
  { deg: 30, lum: 57 },
  { deg: 60, lum: 93, label: "Yellow 60°", kind: "max" },
  { deg: 90, lum: 82 },
  { deg: 120, lum: 72, label: "Green 120°", kind: "min" },
  { deg: 150, lum: 75 },
  { deg: 180, lum: 79, label: "Cyan 180°", kind: "max" },
  { deg: 210, lum: 43 },
  { deg: 240, lum: 7, label: "Blue 240°", kind: "min" },
  { deg: 270, lum: 18 },
  { deg: 300, lum: 28, label: "Magenta 300°", kind: "max" },
  { deg: 330, lum: 25 },
  { deg: 360, lum: 21, label: "Red 360°", kind: "min" },
];

export function ColorInUiSection() {
  const { isFa } = useNoteLocale();
  const [themeId, setThemeId] = useState<ThemePresetId>("blue");
  const [hsb, setHsb] = useState<HsbColor>({ h: 217, s: 78, b: 88 });
  const [shadowId, setShadowId] = useState<ShadowExampleId>("blue");

  const activeTheme = themePresets.find((p) => p.id === themeId) ?? themePresets[0];
  const ramp = buildVariationRamp(activeTheme.base);
  const [lightest, lighter, base, darker, darkest] = ramp;

  const activeShadow = shadowExamples.find((ex) => ex.id === shadowId) ?? shadowExamples[0];
  const pickerHex = hsbToHex(hsb);
  const pickerText = getReadableTextColor(hsb);

  // Build SVG polyline for luminosity wave (viewBox 0 0 600 180)
  const chartLeft = 36;
  const chartRight = 564;
  const chartTop = 26;
  const chartBottom = 146;
  const degToX = (deg: number) => chartLeft + (deg / 360) * (chartRight - chartLeft);
  const lumToY = (lum: number) => chartBottom - (lum / 100) * (chartBottom - chartTop);
  const wavePolyline = luminosityPoints
    .map((pt) => `${degToX(pt.deg).toFixed(1)},${lumToY(pt.lum).toFixed(1)}`)
    .join(" ");

  return (
    <div>
      {/* 1. Variations over color theory */}
      <section className="portfolio-note-block" aria-labelledby="color-variations">
        <div className="portfolio-note-block-heading-row">
          <h2 id="color-variations" className="portfolio-note-block-heading text-balance">
            {isFa ? "۱. یک رنگ پایه، چندین تنوع" : "1. One base color, many variations"}
          </h2>
          <span dir="ltr" className="font-mono text-[11px] text-muted-foreground tabular-nums">
            {formatHsb(activeTheme.base)}
          </span>
        </div>
        <p className="portfolio-note-prose">
          {isFa ? (
            <>
              چرخه‌های رنگ سنتی (مثل پالت‌های مکمل جداشده) به‌ندرت در طراحی رابط کاربری به کار می‌آیند. بیشتر رابط‌های تمیز با{" "}
              <strong>یک رنگ اصلی</strong> شروع می‌شوند و سطح‌ها، کادرها، ورودی‌ها و وضعیت‌ها را از نسخه‌های روشن‌تر و تیره‌تر همان رنگ می‌سازند.
            </>
          ) : (
            <>
              Traditional color wheels (&ldquo;split-complementary palettes&rdquo;) rarely help in UI design. Most clean interfaces start with <strong>one theme color</strong> and build surfaces, borders, inputs, and states from lighter and darker variations of it.
            </>
          )}
        </p>

        <div dir="ltr" className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Base theme color">
          {themePresets.map((preset) => (
            <button
              key={preset.id}
              type="button"
              aria-pressed={preset.id === themeId}
              onClick={() => setThemeId(preset.id)}
              className={getToggleClass(preset.id === themeId)}
            >
              <span
                className="mr-1.5 inline-block size-2 align-middle"
                style={{ backgroundColor: hsbToHex(preset.base) }}
                aria-hidden="true"
              />
              {preset.label}
            </button>
          ))}
        </div>

        {/* 5-step swatch ramp */}
        <div className="mt-3 grid grid-cols-2 overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)] sm:grid-cols-5">
          {ramp.map((step) => {
            const hex = hsbToHex(step.color);
            const textColor = getReadableTextColor(step.color);
            const isBase = step.role === "Base";

            return (
              <div
                key={step.role}
                className="flex flex-col border-b border-r border-border last:border-r-0 sm:border-b-0"
              >
                <div
                  className="flex h-20 flex-col justify-between p-2.5"
                  style={{ backgroundColor: hex, color: textColor }}
                >
                  <span className="font-mono text-[10px] font-medium uppercase tracking-[0.06em]">
                    {step.role}
                    {isBase ? " ★" : ""}
                  </span>
                  <span className="font-mono text-[11px] tabular-nums">{hex}</span>
                </div>
                <div className="bg-card px-2.5 py-2 font-mono text-[10px] leading-[1.35] text-muted-foreground tabular-nums">
                  <div className="text-foreground">{step.use}</div>
                  <div>
                    S {step.color.s}% · B {step.color.b}%
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live mini UI built from those exact 5 variations */}
        <div className="mt-3 overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)] p-4">
          <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
            <span>Mini UI from 1 base color</span>
            <span>5 variations · 0 extra hues</span>
          </div>
          <div className="overflow-hidden border border-border">
            {/* Header bar using Base + recessed Darker search input */}
            <div
              className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5"
              style={{
                backgroundColor: hsbToHex(base.color),
                color: getReadableTextColor(base.color),
              }}
            >
              <span className="font-mono text-[11px] font-semibold tracking-[0.04em]">
                APP BAR (BASE)
              </span>
              <div
                className="flex items-center gap-2 px-2.5 py-1 font-mono text-[11px]"
                style={{
                  backgroundColor: hsbToHex(darker.color),
                  color: getReadableTextColor(darker.color),
                }}
              >
                <span>Search…</span>
                <span className="opacity-70">(Darker)</span>
              </div>
            </div>

            {/* Tinted body surface using Lightest + Lighter border + Darkest ink */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 p-3.5"
              style={{
                backgroundColor: hsbToHex(lightest.color),
                borderTop: `1px solid ${hsbToHex(lighter.color)}`,
                color: hsbToHex(darkest.color),
              }}
            >
              <div>
                <div className="text-[13px] font-semibold">
                  Everything belongs to the same family
                </div>
                <div className="mt-0.5 font-mono text-[11px] opacity-80">
                  Surface: Lightest · Border: Lighter · Text: Darkest
                </div>
              </div>
              <span
                className="px-3 py-1.5 font-mono text-[11px] font-medium"
                style={{
                  backgroundColor: hsbToHex(base.color),
                  color: getReadableTextColor(base.color),
                }}
              >
                Primary CTA
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HSB color model */}
      <section className="portfolio-note-block" aria-labelledby="color-hsb">
        <div className="portfolio-note-block-heading-row">
          <h2 id="color-hsb" className="portfolio-note-block-heading text-balance">
            {isFa ? "۲. انتخاب‌گر رنگ را روی HSB بگذار" : "2. Switch your picker to HSB"}
          </h2>
          <span dir="ltr" className="font-mono text-[11px] text-muted-foreground tabular-nums">
            {pickerHex}
          </span>
        </div>
        <p className="portfolio-note-prose">
          {isFa ? (
            <>
              فرمت‌های RGB و Hex رابطه‌ی بین رنگ‌ها را پنهان می‌کنند. مدل{" "}
              <strong>HSB (فام، اشباع، روشنایی)</strong> با نحوه‌ی فکر کردن ذهن انسان درباره‌ی تغییر رنگ هماهنگ است؛ هر محور را بکش تا ببینی چه تغییری می‌دهد.
            </>
          ) : (
            <>
              RGB and Hex hide how colors relate. <strong>HSB (Hue, Saturation, Brightness)</strong> matches how humans actually think about tweaking a color—drag each axis to see what it changes.
            </>
          )}
        </p>

        <div dir="ltr" className="mt-4 overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)] p-4 sm:p-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-[148px_minmax(0,1fr)]">
            <div
              className="flex min-h-[124px] flex-col justify-between border border-border p-3"
              style={{ backgroundColor: pickerHex, color: pickerText }}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] opacity-80">
                Live swatch
              </span>
              <div>
                <div className="font-mono text-[14px] font-semibold tabular-nums">{pickerHex}</div>
                <div className="mt-0.5 font-mono text-[10px] opacity-85 tabular-nums">
                  {formatHsb(hsb)}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-3">
              {/* Hue */}
              <div>
                <div className="mb-1 flex items-center justify-between font-mono text-[11px] tabular-nums">
                  <label htmlFor="hsb-hue" className="text-foreground">
                    H · Hue <span className="text-muted-foreground">(base pigment)</span>
                  </label>
                  <span className="text-muted-foreground">{hsb.h}°</span>
                </div>
                <div
                  className="h-2 w-full border border-border"
                  style={{
                    background:
                      "linear-gradient(to right, #FF0000 0%, #FFFF00 17%, #00FF00 33%, #00FFFF 50%, #0000FF 67%, #FF00FF 83%, #FF0000 100%)",
                  }}
                />
                <input
                  id="hsb-hue"
                  type="range"
                  min={0}
                  max={360}
                  value={hsb.h}
                  onChange={(e) => setHsb((c) => ({ ...c, h: Number(e.target.value) }))}
                  className="mt-1 w-full accent-foreground"
                />
              </div>

              {/* Saturation */}
              <div>
                <div className="mb-1 flex items-center justify-between font-mono text-[11px] tabular-nums">
                  <label htmlFor="hsb-sat" className="text-foreground">
                    S · Saturation <span className="text-muted-foreground">(gray → vivid)</span>
                  </label>
                  <span className="text-muted-foreground">{hsb.s}%</span>
                </div>
                <div
                  className="h-2 w-full border border-border"
                  style={{
                    background: `linear-gradient(to right, ${hsbToHex({ h: hsb.h, s: 0, b: hsb.b })}, ${hsbToHex({ h: hsb.h, s: 100, b: hsb.b })})`,
                  }}
                />
                <input
                  id="hsb-sat"
                  type="range"
                  min={0}
                  max={100}
                  value={hsb.s}
                  onChange={(e) => setHsb((c) => ({ ...c, s: Number(e.target.value) }))}
                  className="mt-1 w-full accent-foreground"
                />
              </div>

              {/* Brightness */}
              <div>
                <div className="mb-1 flex items-center justify-between font-mono text-[11px] tabular-nums">
                  <label htmlFor="hsb-bri" className="text-foreground">
                    B · Brightness <span className="text-muted-foreground">(black → full light)</span>
                  </label>
                  <span className="text-muted-foreground">{hsb.b}%</span>
                </div>
                <div
                  className="h-2 w-full border border-border"
                  style={{
                    background: `linear-gradient(to right, #000000, ${hsbToHex({ h: hsb.h, s: hsb.s, b: 100 })})`,
                  }}
                />
                <input
                  id="hsb-bri"
                  type="range"
                  min={0}
                  max={100}
                  value={hsb.b}
                  onChange={(e) => setHsb((c) => ({ ...c, b: Number(e.target.value) }))}
                  className="mt-1 w-full accent-foreground"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The Core Rule: Shadows & Lighter Variations */}
      <section className="portfolio-note-block" aria-labelledby="color-core-rule">
        <h2 id="color-core-rule" className="portfolio-note-block-heading text-balance">
          {isFa ? "۳. قاعده‌ی اصلی: اشباع و روشنایی در خلاف جهت هم حرکت می‌کنند" : "3. The core rule: S and B move in opposite directions"}
        </h2>
        <p className="portfolio-note-prose">
          {isFa ? (
            <>
              به سایه‌ها در دنیای واقعی نگاه کن. وقتی سایه روی یک دیوار رنگی می‌افتد، روشنایی پایین می‌آید <strong>و هم‌زمان</strong> اشباع بالا می‌رود. انداختن یک لایه‌ی مشکی نیمه‌شفاف فقط روشنایی را کم می‌کند و اشباعی اضافه نمی‌کند، پس رنگ کدر و خفه می‌شود.
            </>
          ) : (
            <>
              Look at real-world shadows. When a shadow hits a colored wall, brightness drops <strong>and</strong> saturation goes up. Overlaying translucent black only drops brightness—it never adds saturation—so the color turns muddy.
            </>
          )}
        </p>

        <div dir="ltr" className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Shadow example">
          {shadowExamples.map((example) => (
            <button
              key={example.id}
              type="button"
              aria-pressed={example.id === shadowId}
              onClick={() => setShadowId(example.id)}
              className={getToggleClass(example.id === shadowId)}
            >
              {example.label}
            </button>
          ))}
        </div>

        {/* Darker comparison: Black overlay vs HSB rule */}
        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)]">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--band-warm)] px-3.5 py-2 font-mono text-[11px] tabular-nums">
              <span className="text-foreground">Black overlay (B ↓ only)</span>
              <span className="text-muted-foreground">Muddy</span>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-2 border border-border">
                <div
                  className="flex h-24 flex-col justify-between p-2.5"
                  style={{
                    backgroundColor: hsbToHex(activeShadow.base),
                    color: getReadableTextColor(activeShadow.base),
                  }}
                >
                  <span className="font-mono text-[10px] uppercase">Lit base</span>
                  <span className="font-mono text-[10px] tabular-nums">
                    S {activeShadow.base.s}% · B {activeShadow.base.b}%
                  </span>
                </div>
                <div
                  className="flex h-24 flex-col justify-between p-2.5"
                  style={{
                    backgroundColor: hsbToHex(activeShadow.blackOverlay),
                    color: getReadableTextColor(activeShadow.blackOverlay),
                  }}
                >
                  <span className="font-mono text-[10px] uppercase">B ↓ only</span>
                  <span className="font-mono text-[10px] tabular-nums">
                    S {activeShadow.blackOverlay.s}% · B {activeShadow.blackOverlay.b}%
                  </span>
                </div>
              </div>
              <p className="mt-3 font-mono text-[11px] leading-[1.45] text-muted-foreground">
                Saturation stays flat at {activeShadow.blackOverlay.s}%. The darker swatch looks duller and washed out.
              </p>
            </div>
          </div>

          <div className="flex flex-col border border-[var(--border-strong)] bg-card">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--band-warm)] px-3.5 py-2 font-mono text-[11px] tabular-nums">
              <span className="text-foreground">HSB shadow rule (S ↑ + B ↓)</span>
              <span className="text-muted-foreground">Rich</span>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-2 border border-border">
                <div
                  className="flex h-24 flex-col justify-between p-2.5"
                  style={{
                    backgroundColor: hsbToHex(activeShadow.base),
                    color: getReadableTextColor(activeShadow.base),
                  }}
                >
                  <span className="font-mono text-[10px] uppercase">Lit base</span>
                  <span className="font-mono text-[10px] tabular-nums">
                    S {activeShadow.base.s}% · B {activeShadow.base.b}%
                  </span>
                </div>
                <div
                  className="flex h-24 flex-col justify-between p-2.5"
                  style={{
                    backgroundColor: hsbToHex(activeShadow.darkerRule),
                    color: getReadableTextColor(activeShadow.darkerRule),
                  }}
                >
                  <span className="font-mono text-[10px] uppercase">S ↑ · B ↓</span>
                  <span className="font-mono text-[10px] tabular-nums">
                    S {activeShadow.darkerRule.s}% · B {activeShadow.darkerRule.b}%
                  </span>
                </div>
              </div>
              <p className="mt-3 font-mono text-[11px] leading-[1.45] text-foreground">
                {activeShadow.hueNote}
              </p>
            </div>
          </div>
        </div>

        {/* Lighter variation strip heading to white */}
        <div className="mt-4 overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)] p-4">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tabular-nums">
            <span className="text-foreground">Lighter variation = S ↓ + B ↑ → ends at white</span>
            <span className="text-muted-foreground">Shortcut: lower opacity on white</span>
          </div>
          <div className="grid grid-cols-5 border border-border">
            {[
              { label: "Base", color: activeShadow.base },
              {
                label: "Step 1",
                color: {
                  h: activeShadow.base.h,
                  s: Math.round(activeShadow.base.s * 0.72),
                  b: Math.min(96, activeShadow.base.b + 10),
                },
              },
              {
                label: "Step 2",
                color: {
                  h: activeShadow.base.h,
                  s: Math.round(activeShadow.base.s * 0.44),
                  b: Math.min(98, activeShadow.base.b + 18),
                },
              },
              {
                label: "Tint",
                color: {
                  h: activeShadow.base.h,
                  s: Math.round(activeShadow.base.s * 0.18),
                  b: 99,
                },
              },
              { label: "White", color: { h: activeShadow.base.h, s: 0, b: 100 } },
            ].map((step) => {
              const hex = hsbToHex(step.color);
              return (
                <div
                  key={step.label}
                  className="flex h-16 flex-col justify-between p-2"
                  style={{
                    backgroundColor: hex,
                    color: getReadableTextColor(step.color),
                  }}
                >
                  <span className="font-mono text-[10px] uppercase">{step.label}</span>
                  <span className="font-mono text-[9px] tabular-nums">
                    S{step.color.s} B{step.color.b}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Element states are variations */}
      <section className="portfolio-note-block" aria-labelledby="color-states">
        <h2 id="color-states" className="portfolio-note-block-heading text-balance">
          {isFa ? "۴. وضعیت‌های هر عنصر فقط تنوع‌های رنگی‌اند" : "4. Element states are just variations"}
        </h2>
        <p className="portfolio-note-prose">
          {isFa
            ? "وضعیت‌های پیش‌فرض، هاور، فعال و غیرفعال یک دکمه «پالتی از چهار رنگ سبز» نیستند؛ همان یک رنگ پایه‌اند که در فضای HSB کمی روشن‌تر یا تیره‌تر شده است."
            : "A button’s default, hover, active, and disabled states are not “a palette of 4 greens”. They are one base color shifted lighter or darker in HSB."}
        </p>

        <div dir="ltr" className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Button states */}
          <div className="overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)] p-4">
            <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
              Action button · Green (H 122°)
            </div>
            <div className="flex flex-col gap-2">
              {[
                {
                  state: "Default",
                  delta: "Base",
                  color: { h: 122, s: 64, b: 68 },
                },
                {
                  state: "Hover",
                  delta: "S +10% · B −12%",
                  color: { h: 122, s: 74, b: 56 },
                },
                {
                  state: "Pressed",
                  delta: "S +18% · B −24%",
                  color: { h: 122, s: 82, b: 44 },
                },
                {
                  state: "Disabled",
                  delta: "S −40% · B +18%",
                  color: { h: 122, s: 24, b: 86 },
                },
              ].map((item) => {
                const hex = hsbToHex(item.color);
                return (
                  <div key={item.state} className="flex items-center justify-between gap-3">
                    <span
                      className="inline-flex w-28 items-center justify-center px-3 py-1.5 font-mono text-[11px] font-medium"
                      style={{
                        backgroundColor: hex,
                        color: getReadableTextColor(item.color),
                      }}
                    >
                      {item.state}
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground tabular-nums">
                      {item.delta}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Nav tab states */}
          <div className="overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)] p-4">
            <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
              Header nav · Orange (H 24°)
            </div>
            <div className="grid grid-cols-3 overflow-hidden border border-border">
              {[
                {
                  label: "Selected",
                  sub: "B −16%",
                  color: { h: 24, s: 86, b: 74 },
                },
                {
                  label: "Default",
                  sub: "Base",
                  color: { h: 24, s: 80, b: 90 },
                },
                {
                  label: "Hover",
                  sub: "S −22%",
                  color: { h: 24, s: 58, b: 95 },
                },
              ].map((tab) => {
                const hex = hsbToHex(tab.color);
                return (
                  <div
                    key={tab.label}
                    className="flex h-24 flex-col items-center justify-center gap-1 p-2 text-center"
                    style={{
                      backgroundColor: hex,
                      color: getReadableTextColor(tab.color),
                    }}
                  >
                    <span className="font-mono text-[11px] font-semibold">{tab.label}</span>
                    <span className="font-mono text-[10px] opacity-85 tabular-nums">
                      {tab.sub}
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="mt-3 font-mono text-[11px] leading-[1.45] text-muted-foreground">
              Selected sinks darker; hover lifts lighter. Even partial tweaks (only B or only S) work because they follow the same direction.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Hue & Luminosity */}
      <section className="portfolio-note-block" aria-labelledby="color-hue-luminosity">
        <h2 id="color-hue-luminosity" className="portfolio-note-block-heading text-balance">
          {isFa ? "۵. تکلیف فام (Hue) چیست؟ از درخشندگی پیروی کن" : "5. What about Hue? Follow luminosity"}
        </h2>
        <p className="portfolio-note-prose">
          {isFa ? (
            <>
              فام در درجه‌ی دوم اهمیت است و خیلی وقت‌ها می‌شود نادیده‌اش گرفت، اما هر فام حتی در اشباع ۱۰۰٪ و روشنایی ۱۰۰٪، <strong>درخشندگی</strong> ادراکی خودش را دارد: زرد روشن دیده می‌شود و آبی تیره.
            </>
          ) : (
            <>
              Hue is secondary—you can often ignore it—but every hue has its own <strong>luminosity</strong> (perceived lightness) even at 100% S and 100% B. Yellow looks bright; Blue looks dark.
            </>
          )}
        </p>

        {/* Visual luminosity wave chart */}
        <div dir="ltr" className="mt-4 overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)] p-4">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
            <span>Perceived lightness across 0°–360° (at S 100%, B 100%)</span>
            <span>Peaks = CMY · Valleys = RGB</span>
          </div>

          <svg
            viewBox="0 0 600 180"
            className="h-auto w-full"
            role="img"
            aria-label="Luminosity wave across the 360 degree hue spectrum showing high points at Yellow 60, Cyan 180, Magenta 300 and low points at Red 0, Green 120, Blue 240"
          >
            {/* Horizontal reference grid */}
            <line
              x1={chartLeft}
              y1={chartTop}
              x2={chartRight}
              y2={chartTop}
              stroke="var(--border)"
              strokeDasharray="3 4"
            />
            <line
              x1={chartLeft}
              y1={(chartTop + chartBottom) / 2}
              x2={chartRight}
              y2={(chartTop + chartBottom) / 2}
              stroke="var(--border)"
              strokeDasharray="3 4"
            />
            <line
              x1={chartLeft}
              y1={chartBottom}
              x2={chartRight}
              y2={chartBottom}
              stroke="var(--border)"
            />

            {/* Spectrum bar at bottom */}
            <defs>
              <linearGradient id="hue-spectrum-bar" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF0000" />
                <stop offset="16.7%" stopColor="#FFFF00" />
                <stop offset="33.3%" stopColor="#00FF00" />
                <stop offset="50%" stopColor="#00FFFF" />
                <stop offset="66.7%" stopColor="#0000FF" />
                <stop offset="83.3%" stopColor="#FF00FF" />
                <stop offset="100%" stopColor="#FF0000" />
              </linearGradient>
            </defs>
            <rect
              x={chartLeft}
              y={chartBottom + 8}
              width={chartRight - chartLeft}
              height={8}
              fill="url(#hue-spectrum-bar)"
            />

            {/* Luminosity wave */}
            <polyline
              fill="none"
              stroke="var(--foreground)"
              strokeWidth="2"
              points={wavePolyline}
            />

            {/* Min / Max markers */}
            {luminosityPoints
              .filter((pt) => pt.kind)
              .map((pt) => {
                const x = degToX(pt.deg);
                const y = lumToY(pt.lum);
                const swatch = hsbToHex({ h: pt.deg, s: 100, b: 100 });
                const isPeak = pt.kind === "max";
                return (
                  <g key={pt.deg}>
                    <line
                      x1={x}
                      y1={y}
                      x2={x}
                      y2={chartBottom}
                      stroke="var(--border)"
                      strokeDasharray="2 3"
                    />
                    <circle
                      cx={x}
                      cy={y}
                      r="5"
                      fill={swatch}
                      stroke="var(--foreground)"
                      strokeWidth="1.5"
                    />
                    <text
                      x={x}
                      y={isPeak ? y - 10 : y + 16}
                      textAnchor={pt.deg === 0 ? "start" : pt.deg === 360 ? "end" : "middle"}
                      fill="var(--muted-foreground)"
                      fontFamily="var(--font-geist-mono), monospace"
                      fontSize="9"
                    >
                      {pt.label}
                    </text>
                  </g>
                );
              })}
          </svg>

          {/* Two direction cards */}
          <div className="mt-3 grid grid-cols-1 gap-3 border-t border-[var(--border-subtle)] pt-3 sm:grid-cols-2">
            <div className="border border-border bg-background p-3">
              <div className="font-mono text-[11px] font-medium text-foreground">
                Darker → shift Hue toward RGB
              </div>
              <p className="mt-1 font-mono text-[10px] leading-[1.45] text-muted-foreground">
                Nearest valley: <strong>Red (0°)</strong>, <strong>Green (120°)</strong>, or{" "}
                <strong>Blue (240°)</strong>. Coral (21°) shifts down → 12°; Teal (194°) shifts up → 206°.
              </p>
            </div>
            <div className="border border-border bg-background p-3">
              <div className="font-mono text-[11px] font-medium text-foreground">
                Lighter → shift Hue toward CMY
              </div>
              <p className="mt-1 font-mono text-[10px] leading-[1.45] text-muted-foreground">
                Nearest peak: <strong>Yellow (60°)</strong>, <strong>Cyan (180°)</strong>, or{" "}
                <strong>Magenta (300°)</strong>. Matches the brighter feel of S ↓ + B ↑.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Cheat sheet */}
      <section className="portfolio-note-block" aria-labelledby="color-cheat-sheet">
        <h2 id="color-cheat-sheet" className="portfolio-note-block-heading text-balance">
          {isFa ? "۶. برگه‌ی تقلب عملی رنگ" : "6. Practical color cheat sheet"}
        </h2>
        <p className="portfolio-note-prose">
          {isFa
            ? "همه‌ی چیزهایی که هنگام تنظیم رنگ در فیگما یا CSS باید یادت بماند."
            : "Everything to remember when adjusting color in Figma or CSS."}
        </p>

        <dl className="portfolio-note-rules">
          {(isFa ? colorRulesFa : colorRules).map((item) => (
            <div key={item.term} className="portfolio-note-rule">
              <dt>{item.term}</dt>
              <dd className={isFa ? "" : "font-mono text-[12px] tabular-nums"}>{item.spec}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
