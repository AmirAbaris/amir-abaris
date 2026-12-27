# Design System — Amir Mahdi Zarei Nejad Portfolio

Single-source design system specification for the portfolio UI, refactored to a Notion-inspired editorial aesthetic. Source CSS variables live in [app/globals.css](file:///Users/amirabaris/.t3/worktrees/amir-abaris/t3-cf0b3aa0-b5684a3c59b6899d/app/globals.css).

> **Scope rule:** Honor the Notion aesthetic grammar (warm grays, pure white paper canvas, 9999px pill buttons, 12px hairline-bordered cards, 5 faint layered shadows, tinted surface bands, 80px section rhythm) while preserving 100% of Amir's real portfolio content, projects, routes (`/`, `/chat`, `/notes`, `/notes/[slug]`), and Persian RTL notes. Never copy Notion's logo, name, or marketing copy.

---

## 1. Visual Identity

- **Theme**: Light-first warm alabaster paper (`#faf9f6`) with pure white `12px` hairline cards (`#ffffff`) and a derived warm espresso-obsidian dark mode (`.dark`, `#181716` canvas / `#21201f` cards) persisted in `localStorage`.
- **Canvas**: Clean flat paper surface. Remove the legacy 16px SVG dot grid and dashed section rules in favor of crisp 1px hairlines (`rgba(0, 0, 0, 0.1)`) and warm surface lift.
- **Layout**: Preserved single-column editorial shell (`max-width: 696px`, centered, `58px 28px 64px` padding with safe-area insets) and an 80px desktop section rhythm (`gap-16 sm:gap-20`).
- **Personal Brand Layer**: Drafting Vermilion signature ink (`#c43d1d` light / `#f27457` dark), `Source Serif 4` editorial headings paired with `Geist` / `Inter` UI controls, and soft notebook-highlighter marks on key metrics (`--metric-highlight`).
- **Component Stack**: Existing **shadcn/ui** (`radix-luma` style, Tailwind CSS v4, Radix primitives, `cva`, `clsx`, `tailwind-merge`, `lucide-react`) adapted to the Notion token layer.

---

## 2. Color Tokens & Contrast Verification

All foreground/background pairs below are measured against WCAG 2.1 AA (`>= 4.5:1` normal text, `>= 3.0:1` large text and UI components).

### Core Surface & Text Tokens

| Role | Token | Light (Pinned) | Dark (Derived Warm Obsidian) | Measured Contrast (L / D) |
| --- | --- | --- | --- | --- |
| Canvas | `--background` | `#faf9f6` | `#181716` | — |
| Primary ink | `--foreground` | `#111111` | `#f5f4f2` | `17.94:1` / `16.29:1` (AAA) |
| Card surface | `--card` | `#ffffff` | `#21201f` | `18.88:1` / `14.80:1` (AAA) |
| Popover surface | `--popover` | `#ffffff` | `#272524` | `18.88:1` / `13.48:1` (AAA) |
| Warm secondary surface | `--secondary` | `#f3f1ec` | `#262523` | `17.20:1` / `13.80:1` (AAA) |
| Warm muted surface | `--muted` | `#f3f1ec` | `#262523` | — |
| Warm muted ink | `--muted-foreground` | `#615d59` | `#a6a29c` | `6.20:1` / `7.05:1` (AA) |
| Warm stone / pill secondary | `--accent` | `#dfdcd9` | `#32302e` | `13.83:1` / `11.96:1` (AAA) |
| Primary pill fill | `--primary` | `#050505` | `#f5f4f2` | `20.38:1` / `16.29:1` (AAA) |
| Primary pill text | `--primary-foreground` | `#ffffff` | `#111111` | `20.38:1` / `16.29:1` (AAA) |
| Hairline card border | `--border` | `rgba(0, 0, 0, 0.10)` | `rgba(255, 255, 255, 0.10)` | Hairline structural border |
| Hover / active border | `--border-strong` | `rgba(0, 0, 0, 0.18)` | `rgba(255, 255, 255, 0.20)` | Interactive elevation border |
| Subtle divider | `--border-subtle` | `rgba(0, 0, 0, 0.06)` | `rgba(255, 255, 255, 0.06)` | Hairline internal divider |
| Input border | `--input` | `rgba(0, 0, 0, 0.14)` | `rgba(255, 255, 255, 0.15)` | Form control boundary |
| Signature ink & focus ring | `--brand-accent`, `--ring` | `#c43d1d` | `#f27457` | `4.95:1` / `6.32:1` (AA) |
| Signature ink hover | `--brand-accent-hover` | `#a83216` | `#ff8b70` | `6.10:1` / `7.40:1` (AA) |
| Signature ink text | `--brand-accent-foreground` | `#ffffff` | `#111111` | `5.21:1` / `6.66:1` (AA) |
| Signature ink soft fill | `--brand-accent-soft` | `rgba(196, 61, 29, 0.09)` | `rgba(242, 116, 87, 0.14)` | — |
| Metric notebook highlight | `--metric-highlight` | `#fbeae5` | `rgba(242, 116, 87, 0.16)` | Highlights `**metrics**` |
| Destructive | `--destructive` | `#cf352e` | `#ff6b66` | `5.00:1` / `6.32:1` (AA) |

> **Contrast adjustment note:** Pure Notion blue `#0075de` measured `4.33:1` on `#f9f9f8` and `4.05:1` on `#e6f3fe` (below 4.5:1 AA for normal text). Deepening `--brand-accent` slightly to `#0068c8` keeps the exact Notion blue hue while passing WCAG AA across `#ffffff` (`5.51:1`), `#f9f9f8` (`5.23:1`), and `#e6f3fe` (`4.88:1`).

### Tinted Surface Bands

Used sparingly to pace long scroll sections, callout blocks, and featured project or AI panels.

| Band Role | Token | Light (Pinned) | Dark (Derived) | Primary Ink Contrast (L / D) | Muted Ink Contrast (L / D) |
| --- | --- | --- | --- | --- | --- |
| Warm paper | `--band-warm` | `#f9f9f8` | `#20201e` | `17.92:1` / `14.82:1` | `6.19:1` / `6.42:1` |
| Soft sky | `--band-blue-strong` | `#e6f3fe` | `#182430` | `16.71:1` / `14.32:1` | `5.78:1` / `6.20:1` |
| Ice tint | `--band-blue` | `#f2f9ff` | `#161f29` | `17.75:1` / `15.10:1` | `6.14:1` / `6.55:1` |
| Warm blush | `--band-blush` | `#fef3f1` | `#291c1b` | `17.34:1` / `14.97:1` | `6.00:1` / `6.48:1` |

---

## 3. Typography & Font Licensing Fix

`Die Grotesk` and `NotionInter` are proprietary fonts and are **not** used. They are replaced with legally free web fonts loaded via `next/font/google` with `display: "swap"` and matched optical tracking:

| Role | Font Family | CSS Variable | OpenType / Usage |
| --- | --- | --- | --- |
| Editorial Display & Headings | `Source Serif 4` (500, 600, 700) | `--font-editorial` (`--font-display`, `--font-heading`) | Warm editorial authority for `h1`, section `h2`s, and note titles. |
| UI Controls & Pills | `Inter` (400, 500, 600, 700) | `--font-ui` (`--font-ui-sans`) | Tight-tracked pill buttons, chips, and compact UI controls. |
| Body Prose | `Geist` (400, 500, 600) | `--font-sans` | Clean neo-grotesque body copy, descriptions, and chat prose. |
| Mono & Metrics | `Geist Mono` (400, 500) | `--font-geist-mono` | Dates, star counts, code, tabular metrics (`font-variant-numeric: tabular-nums`). |
| Persian (RTL) | `Vazirmatn` | `--font-vazirmatn` | Persian notes under `.note-locale-fa` with `letter-spacing: 0`. |
| Signature | `Caveat` | `--font-handwriting` | Footer brand mark (`BrandMark`). |

### Responsive Type Scale

The 80px desktop display heading scales smoothly with `clamp()` from 375px mobile to 1440px desktop without horizontal overflow.

| Token | Value | Line Height | Tracking | Role |
| --- | --- | --- | --- | --- |
| `--type-display` | `clamp(2rem, 4.8vw, 3.25rem)` (32px → 52px) | `1.08` | `-0.03em` | Display headlines (`/notes/[slug]`) |
| `--type-title` | `clamp(1.625rem, 3.6vw, 2.25rem)` (26px → 36px) | `1.15` | `-0.025em` | Hero & page titles (`/`, `/notes`, `/chat`) |
| `--type-section` | `clamp(1.375rem, 2vw + 0.5rem, 1.75rem)` (22px → 28px) | `1.2` | `-0.025em` | Section headings (`h2`) |
| `--type-heading` | `1.125rem` (18px) | `1.3` | `-0.015em` | Card titles (`h3`) and subheadings |
| `--type-body` | `1rem` (16px) | `1.6` | `-0.005em` | Editorial prose, summaries, chat messages |
| `--type-ui` | `0.875rem` (14px) | `1.45` | `-0.005em` | Pill button labels, metadata rows, cards |
| `--type-caption` | `0.75rem` (12px) | `1.4` | `0em` | Tags, dates, eyebrows, tooltips |

---

## 4. Radii, Borders, Shadows & Rhythm

### Radii

- `--radius-xs`: `6px` — inline code, micro icons, compact tags
- `--radius-control`: `8px` — text inputs, search bars, icon buttons
- `--radius-card`: `12px` — all cards, expandable project containers, note cards, popovers
- `--radius-band`: `16px` — tinted section bands and callout containers
- `--radius-pill`: `9999px` — all primary/secondary pill buttons, skill chips, filter tabs

### Borders

- Default card border: `1px solid var(--border)` (`1px solid rgba(0, 0, 0, 0.10)` light, `1px solid rgba(255, 255, 255, 0.10)` dark).
- Hover / active border: `1px solid var(--border-strong)`.
- Focus ring: `2px solid var(--ring)` with `2px` offset on `:focus-visible`.

### 5 Faint Layered Shadow Recipes

| Level | Token | Light Mode Recipe | Dark Mode Recipe | Usage |
| --- | --- | --- | --- | --- |
| 1 — Hairline lift | `--shadow-xs` | `0 1px 1px rgba(0,0,0,0.03), 0 1px 2px rgba(0,0,0,0.04)` | `0 1px 2px rgba(0,0,0,0.28)` | Pill buttons, small chips |
| 2 — Card rest | `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.04), 0 2px 6px rgba(0,0,0,0.03)` | `0 1px 2px rgba(0,0,0,0.34), 0 4px 10px rgba(0,0,0,0.22)` | 12px cards at rest |
| 3 — Card hover | `--shadow-md` | `0 2px 4px rgba(0,0,0,0.04), 0 8px 18px -4px rgba(0,0,0,0.06)` | `0 4px 8px rgba(0,0,0,0.38), 0 12px 24px -6px rgba(0,0,0,0.32)` | Hovered cards, sticky header |
| 4 — Popover | `--shadow-lg` | `0 4px 10px rgba(0,0,0,0.05), 0 14px 32px -6px rgba(0,0,0,0.09)` | `0 6px 14px rgba(0,0,0,0.45), 0 18px 36px -8px rgba(0,0,0,0.42)` | Social hover cards, tooltips |
| 5 — Floating sheet | `--shadow-xl` | `0 8px 16px rgba(0,0,0,0.06), 0 24px 48px -12px rgba(0,0,0,0.12)` | `0 10px 24px rgba(0,0,0,0.52), 0 28px 56px -12px rgba(0,0,0,0.5)` | Sheets, modals, floating drawers |

### Section Rhythm

- `--section-gap`: `clamp(3.5rem, 6vw, 5rem)` (`56px` mobile → `80px` desktop).
- Heading-to-content gap: `24px` (`1.5rem`).
- Card internal padding: `20px`–`24px`.

---

## 5. Motion & Interaction Rules

- **Curves**: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` (entrances, press feedback, hovers), `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` (panel height/tab swaps).
- **Duration ceiling**: `< 300ms` for all UI transitions (`140ms`–`220ms` standard). Never use `transition: all`; enumerate explicit properties (`transform`, `opacity`, `background-color`, `border-color`, `box-shadow`).
- **Pill button press**: Subtle `:active { transform: scale(0.97); }` on pill buttons and interactive chips.
- **Hover gating**: Wrap hover lifts/color shifts in `@media (hover: hover) and (pointer: fine)` to prevent sticky hover states on touch devices.
- **Origin-aware popovers**: Hover cards and tooltips animate from `var(--radix-popper-transform-origin)` (`scale(0.96)` → `scale(1)` + `opacity`).
- **Reduced motion**: `@media (prefers-reduced-motion: reduce)` disables transforms, collapses durations to `0.01ms`, and sets `scroll-behavior: auto`.
- **Mobile-native hygiene**: `min-h-dvh` instead of `100vh`, `-webkit-tap-highlight-color: transparent`, `touch-action: manipulation`, safe-area padding on fixed/sticky edges, `16px` minimum input font size on `/chat` to prevent iOS auto-zoom.

---

## 6. Component & Route Refactor Map

| Existing Surface / Component | Current Look (Anti-reference) | Target Notion System |
| --- | --- | --- |
| `app/layout.tsx` & `app/globals.css` | Dark-first `#0f1012` dot-grid canvas, `696px` column, `Geist` only, `6px`/`8px` radii | Light-first `#ffffff` paper canvas, `Inter` + `Geist` + `Geist Mono` + `Vazirmatn` + `Caveat`, Notion tokens, 5 shadows, 80px rhythm |
| `components/home-view.tsx` (Hero & CTAs) | Compact `h1` (`32px`), blue square AI button, outlined square copy button | Responsive `clamp()` display heading (`40px → 80px`), `#050505` black primary pill (`Ask my AI`), `#dfdcd9` warm-gray secondary pill (`Copy email`), clean top bar |
| `components/projects-section.tsx` & `animated-project.tsx` | Stacked borderless accordion rows with dashed dividers | 12px hairline-bordered cards (`1px solid rgba(0,0,0,0.1)`), `--shadow-sm` at rest / `--shadow-md` on hover, crisp stack pills, Clarity Ladder inside structured card body |
| `components/other-projects-strip.tsx` | Inline dotted text strip with plain drawer | Warm paper (`#f9f9f8`) 12px card container with pill project toggles and smooth disclosure drawer |
| `components/experience-section.tsx` | Dashed timeline with square 0px dots | Clean hairline timeline on `#f9f9f8` warm band with rounded indicators and pill toggle (`See more` / `See less`) |
| `components/skills-section.tsx` | Flat mono rows with 6px chips | Warm stone/paper pill chips (`9999px`) grouped cleanly with hairline borders |
| `components/design-notes-section.tsx` & `design-note-card.tsx` | Flat bordered rows | 12px Notion document cards with hairline borders, subtle cover framing, and `--band-blue` / `--band-warm` accents |
| `components/education-section.tsx` & Footer | Dashed divider footer | Clean hairline card + warm blush (`#fef3f1`) or warm paper (`#f9f9f8`) availability CTA band with pill email link |
| `app/chat/page.tsx` & `components/chat/chat-view.tsx` | Dark-first chat shell, 6px starter buttons | Light-first Notion AI workspace feel, `#f2f9ff` / `#e6f3fe` welcome tint, pill starter prompts, 12px composer with 16px mobile input font |
| `app/notes/page.tsx` & `app/notes/[slug]/page.tsx` | 696px dashed editorial layout | Notion document reading layout (`68ch` prose measure, 12px figure frames, pill locale toggle, preserved Persian RTL `Vazirmatn`) |

---

## 7. Interactive Primitive Audit (`pick-ui-library`)

Audited `package.json`, `components.json`, and all interactive components in `components/`:

- **Already solid (keep, restyle to Notion tokens):**
  - `HoverCard` (`components/ui/hover-card.tsx`, Radix) — powers `SocialPreviewCard`. Accessible, origin-aware; restyle to 12px radius + `--shadow-lg` + hairline border.
  - `Tooltip` (`components/ui/tooltip.tsx`, Radix) — powers `ThemeToggle`.
  - `Sheet` (`components/ui/sheet.tsx`, Radix) — available if mobile nav drawer is needed.
  - `clsx`, `class-variance-authority`, `tailwind-merge` — already installed and aligned with `pick-ui-library`.
- **Hand-rolled disclosures (keep, no library churn needed):**
  - `AnimatedProject` & `OtherProjectsStrip` use semantic `<button aria-expanded aria-controls>` disclosures without focus traps or portals — appropriate for native accessible disclosures.
- **Flagged optional upgrades (only install if needed in Phase 2/3):**
  - **Toasts**: If we add toast feedback (e.g. copy-email confirmation beyond the inline morphing pill), use **Sonner** (`sonner`). Currently the inline morphing button handles this cleanly without extra dependencies.
  - **Theme switching**: `ThemeToggle` uses an inline `<head>` script + `localStorage` (no FOUC). `next-themes` is the `pick-ui-library` standard, but keeping the zero-dependency script avoids unnecessary churn unless system-theme syncing (`system` mode) is requested.
  - **Motion**: Plain CSS transitions handle pill presses, hover lifts, and disclosures cleanly. Only add `motion` if Phase 2 requires spring-physics layout animations.

---

## 8. Learned Taste Rules

### Spacing & layout

- **Always preserve the `696px` single-column editorial layout, section order, and content; never restructure page geometry during visual-system refactors.**
  Why: changing layout structure broke the preferred reading flow; only the surface and token language should evolve.
  <!-- 2026-12-27: "HATE IT, i prefer my old layout and content, just change the design language dont toch other stuff" -->

### Color & Typography

- **Always layer personal brand tokens (`#faf9f6` alabaster ground, `Source Serif 4` headings, `--brand-accent` vermilion `#c43d1d` / `#f27457`, and `--metric-highlight`) on top of Notion's neutral skeleton; never ship sterile `#ffffff` + generic SaaS-blue surfaces.**
  Why: pure neutral Notion tokens without a personal ink and typographic contrast feel soulless and forgettable.
  <!-- 2026-12-27: "this version, feels little soul less and easy to forget and too safe tbh. like i dont see any perosnality that make it shine to be a brand for us" -->

### Copy & Interaction

- **Never add decorative margin notes, helper arrows, or explanatory micro-copy beside primary CTA button rows.**
  Why: decorative annotations next to CTAs add visual noise and clutter the action row.
  <!-- 2026-12-27: "remove this tho, extra noise" -->

