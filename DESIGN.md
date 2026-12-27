# Design System

Single-source token and layout reference for the portfolio UI. Source tokens live in `app/globals.css`.

## Visual Identity

- **Theme**: Dark-first charcoal canvas with a light mode toggle persisted in `localStorage`.
- **Canvas**: 16px repeating SVG dot grid (`rgba(255,255,255,0.05)` in dark, `rgba(0,0,0,0.055)` in light).
- **Layout**: Single-column editorial shell (`max-width: 696px`, centered, `58px 28px 64px` padding).
- **Dividers**: 1px dashed horizontal rules (`1px dashed var(--border)`) separate sections and timeline tracks.
- **Color balance**: Monochrome surface and text hierarchy with a single blue focal accent (`--brand-accent`) for focus rings, active highlights, and AI entry points.

## Color Tokens

| Role | Token | Light | Dark |
| --- | --- | --- | --- |
| Canvas | `--background` | `#f7f7f5` | `#0f1012` |
| Primary text | `--foreground` | `#141413` | `#f2f3f5` |
| Card surface | `--card` | `#ffffff` | `#16181c` |
| Popover surface | `--popover` | `#ffffff` | `#191b20` |
| Secondary surface | `--secondary` | `#eeeeec` | `#1e2026` |
| Muted surface | `--muted` | `#efefed` | `#1b1d22` |
| Muted text | `--muted-foreground` | `#5a5a56` | `#9a9fa8` |
| Hover accent surface | `--accent` | `#e7e7e4` | `#24272f` |
| Primary control fill | `--primary` | `#141413` | `#ededed` |
| Primary control text | `--primary-foreground` | `#ffffff` | `#0f1012` |
| Default border | `--border` | `#e2e2de` | `#2a2d35` |
| Hover / active border | `--border-strong` | `#b8b8b2` | `#434854` |
| Input border | `--input` | `#d2d2ce` | `#30343e` |
| Brand accent / focus ring | `--brand-accent`, `--ring` | `#0066e6` | `#4d9eff` |
| Brand accent hover | `--brand-accent-hover` | `#0055c2` | `#6bb0ff` |
| Brand accent text | `--brand-accent-foreground` | `#ffffff` | `#0b0e14` |
| Brand accent soft fill | `--brand-accent-soft` | `rgba(0, 102, 230, 0.08)` | `rgba(77, 158, 255, 0.12)` |
| Destructive | `--destructive` | `#d92d42` | `#ff4557` |

## Typography

| Role | Font Family | CSS Variable | Usage |
| --- | --- | --- | --- |
| Sans | `Geist` | `--font-sans` | Display, headings, body prose, buttons, controls |
| Mono | `Geist Mono` | `--font-geist-mono` | Metadata, dates, categories, tags, eyebrows, inline code, tabular numbers |
| Persian (RTL) | `Vazirmatn` | `--font-vazirmatn` | Persian notes under `.note-locale-fa` with zero tracking |
| Handwriting | `Caveat` | `--font-handwriting` | Signature mark |

### Type Scale

| Token | Value | Role |
| --- | --- | --- |
| `--type-caption` | `0.75rem` (12px) | Labels, tags, eyebrows, chart captions, inline code |
| `--type-ui` | `0.875rem` (14px) | Compact UI labels, timeline items, chat markdown |
| `--type-body` | `1rem` (16px) | Editorial prose and descriptions |
| `--type-heading` | `1.125rem` (18px) | Section headings (`h2`) |
| `--type-title` | `clamp(1.375rem, 3.2vw, 1.75rem)` | Page and article titles |
| `--type-display` | `clamp(1.625rem, 4vw, 2rem)` | Hero display heading |

## Radius, Borders, Elevation, and Motion

- **Radius**: `--radius-xs: 4px` (inline code, tech icons, small diagram bars), `--radius-control: 6px` (`--radius` default, buttons, inputs, icon links, diagram cards), `--radius-surface: 8px` (cards, panels, modals).
- **Borders**: `1px solid var(--border)` at rest; transitions to `var(--border-strong)` on hover/focus; `2px solid var(--ring)` with `2px` offset on `:focus-visible`.
- **Elevation**:
  - `--shadow-control`: `0 1px 2px rgba(0, 0, 0, 0.08)` (light), `0 1px 2px rgba(0, 0, 0, 0.24)` (dark).
  - `--shadow-popover`: `0 10px 24px -6px rgba(0, 0, 0, 0.14), 0 2px 6px rgba(0, 0, 0, 0.06)` (light), `0 12px 28px -6px rgba(0, 0, 0, 0.55), 0 2px 8px rgba(0, 0, 0, 0.32)` (dark).
- **Motion**: Standard easing `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` at `140ms`–`180ms` for interactive state transitions. Global `@media (prefers-reduced-motion: reduce)` sets `scroll-behavior: auto`, collapses animation/transition durations to `0.01ms`, and disables active/hover transforms.
