export type DesignNoteCategory =
  | "typography"
  | "layout"
  | "color"
  | "motion"
  | "accessibility"
  | "ux";

export type DesignNoteSource = {
  label: string;
  href: string;
};

export type DesignNoteSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type DesignNoteImage = {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
};

export type DesignNote = {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  category: DesignNoteCategory;
  coverSrc: string;
  coverLightSrc?: string;
  coverAlt: string;
  summary: string;
  sections: DesignNoteSection[];
  images?: DesignNoteImage[];
  sources: DesignNoteSource[];
};

const categoryLabels: Record<DesignNoteCategory, string> = {
  typography: "Typography",
  layout: "Layout",
  color: "Color",
  motion: "Motion",
  accessibility: "Accessibility",
  ux: "UX",
};

export function getCategoryLabel(category: DesignNoteCategory) {
  return categoryLabels[category];
}

export const designNotes: DesignNote[] = [
  {
    slug: "interface-details",
    title: "Interface details that feel better",
    subtitle: "Eleven small craft rules for type, geometry, motion, and depth",
    date: "2026-12-23",
    category: "ux",
    coverSrc: "/notes/covers/interface-details.svg",
    coverLightSrc: "/notes/covers/interface-details-light.svg",
    coverAlt:
      "Minimal interface craft cover: concentric nested radii diagram (R_out = R_in + pad), optical play-icon alignment, and staggered motion timing bars",
    summary:
      "Great interfaces rarely come from one big move. They come from small craft decisions in wrapping, concentric radii, interruptible motion, optical alignment, and subtle depth—explored here with live interactive demos.",
    sections: [],
    sources: [
      {
        label: "Details that make interfaces feel better — Jakub Krehel",
        href: "https://jakub.kr/writing/details-that-make-interfaces-feel-better",
      },
    ],
  },
  {
    slug: "invisible-details-of-interaction-design",
    title: "Invisible details of interaction design",
    subtitle: "Metaphors, momentum, thresholds, and when to skip motion",
    date: "2026-12-23",
    category: "ux",
    coverSrc: "/notes/covers/invisible-details-of-interaction-design.svg",
    coverLightSrc: "/notes/covers/invisible-details-of-interaction-design-light.svg",
    coverAlt:
      "Minimal interaction design cover showing swipe momentum curves, gesture thresholds, and a Fitts's Law radial target",
    summary:
      "Why great interfaces feel natural without calling attention to themselves. Rauno Freiberg’s interaction principles distilled into short rules for gestures, physics, motion, and input.",
    sections: [
      {
        title: "Metaphors and physics",
        bullets: [
          "Reuse one gesture across the whole system so learning compounds. Tapping and swiping cover most of iOS because layers behave like a deck of cards.",
          "Make transitions interruptible. Flipping a page in a book can stop mid-motion, and UI transitions should too.",
          "Preserve momentum and direction. Dismissed apps should follow the speed and angle of the throw instead of a fixed timing curve.",
          "Anchor precision gestures where intent starts. Pinch-to-zoom starts with fingers together because picking an exact anchor point is easier that way.",
        ],
      },
      {
        title: "Gesture thresholds and response",
        bullets: [
          "Trigger lightweight actions during the swipe once movement crosses a distance threshold. Pulling down for search should appear live so you can peek and cancel in one motion.",
          "Trigger destructive actions only on release. Closing an app in the switcher waits until you let go so an accidental swipe never destroys state.",
          "React on the first pixel of movement. Apply scale or translation as fingers move, then snap past the threshold. Waiting for the threshold to animate from 0 to 1 gives zero affordance.",
        ],
      },
      {
        title: "Spatial consistency and morphing",
        bullets: [
          "Animate from the element that explains ownership. Expanding Spotify from Dynamic Island opens from its app icon or the switcher edge to show the audio source. A Clock timer opens from the Island itself because only one app owns it.",
          "Morph shapes across states. Swiping an app home stretches its icon from the bottom edge to connect the vertical screen and square icon. That transition breaks only when an icon ignores safe zones.",
        ],
      },
      {
        title: "When to skip motion",
        bullets: [
          "Skip entrance motion on high-frequency keyboard and mouse actions. Command menus, right-click menus, and app switchers run hundreds of times a day, so animation turns into perceived lag.",
          "Keep subtle exit feedback when confirmation matters. macOS context menus open without delay, blink the chosen item, and fade out so the selection registers.",
          "Shortcut fast repeat input. Quick Command+Tab presses switch windows right away without flashing the switcher overlay.",
        ],
      },
      {
        title: "Touch visibility and ergonomics",
        bullets: [
          "Never hide what a finger covers. Show a magnifying loupe above the caret or an enlarged keycap on press, and hide the helper once the finger moves clear.",
          "Keep drag gestures active when a thumb slides off a tiny target like a scrub bar. Users can then see the control while adjusting it.",
          "Design for Fitts’s Law. Screen corners have infinite target depth because the pointer cannot overshoot. Radial menus give every action equal distance so muscle memory takes over.",
        ],
      },
      {
        title: "Context, scrolling, and delight",
        bullets: [
          "Use context as implicit input. Raising brightness for a wallet pass, showing maps on the lock screen, or blurring banking screens in the app switcher removes manual steps.",
          "Protect active scroll momentum. Moving the pointer over a neighboring window mid-scroll should not hijack scrolling until you focus it.",
          "Help users recover place and enjoy small details. Shake-to-find-cursor, double-tap scroll landmarks, and tactile fidgetable details reward everyday use.",
        ],
      },
    ],
    sources: [
      {
        label: "Invisible Details of Interaction Design — Rauno Freiberg",
        href: "https://rauno.me/craft/interaction-design",
      },
    ],
  },
  {
    slug: "color-in-ui-design",
    title: "Color in UI design",
    subtitle: "One base hue, HSB variations, and luminosity shifts",
    date: "2026-12-20",
    category: "color",
    coverSrc: "/notes/covers/color-in-ui-design.svg",
    coverLightSrc: "/notes/covers/color-in-ui-design-light.svg",
    coverAlt:
      "Minimal color framework cover: five-step HSB ramp from one blue hue with lighter and darker variation rules",
    summary:
      "Skip abstract color wheels. Build clean interfaces from one base color by moving Saturation and Brightness in opposite directions, plus a simple luminosity rule for Hue.",
    sections: [],
    sources: [
      {
        label: "Color in UI Design: A (Practical) Framework — Erik D. Kennedy (Learn UI Design)",
        href: "https://www.learnui.design/blog/color-in-ui-design-a-practical-framework.html",
      },
    ],
  },
  {
    slug: "editorial-typographic-hierarchy",
    title: "Editorial typographic hierarchy",
    subtitle: "Six-tier anatomy, modular scales, and spacing ratios in code",
    date: "2026-12-20",
    category: "typography",
    coverSrc: "/notes/covers/editorial-typographic-hierarchy.svg",
    coverLightSrc: "/notes/covers/editorial-typographic-hierarchy-light.svg",
    coverAlt:
      "Minimal editorial typography cover: six-tier article grid with H1 display mark, kicker rule, and 65ch measure markers",
    summary:
      "How editorial pages guide the eye from kicker to body copy. Six text roles, three contrast levers, modular scale ratios, and asymmetric heading spacing with live coded demos.",
    sections: [],
    sources: [
      {
        label:
          "The Elements of Typographic Style Applied to the Web (3.1.1: Scale) — Richard Rutter",
        href: "https://webtypography.net/3.1.1",
      },
      {
        label:
          "The Elements of Typographic Style Applied to the Web (2.1.2: Measure) — Richard Rutter",
        href: "https://webtypography.net/2.1.2",
      },
      {
        label: "Headings — Butterick’s Practical Typography",
        href: "https://practicaltypography.com/headings.html",
      },
      {
        label: "Rhythm in Web Typography — Matej Latin (Better Web Type)",
        href: "https://betterwebtype.com/articles/2018/10/15/rhythm-in-web-typography/",
      },
    ],
  },
  {
    slug: "laws-of-ux",
    title: "Laws of UX",
    subtitle: "30 psychology rules with coded UI demos",
    date: "2026-12-20",
    category: "ux",
    coverSrc: "/notes/covers/laws-of-ux.svg",
    coverLightSrc: "/notes/covers/laws-of-ux-light.svg",
    coverAlt:
      "Minimal UX cover: geometric diagram of proximity clusters, an accent circle, and target blocks",
    summary:
      "Thirty psychology rules that explain how people read, decide, and use interfaces. Kept here as a visual cheat sheet while building, adapted from Jon Yablonski's Laws of UX.",
    sections: [],
    sources: [
      {
        label: "Laws of UX — Jon Yablonski",
        href: "https://lawsofux.com/",
      },
    ],
  },
  {
    slug: "type-only-changelog",
    title: "Type-only changelog",
    subtitle: "Hierarchy with size, weight, and gray—no color crutches",
    date: "2026-12-19",
    category: "typography",
    coverSrc: "/notes/covers/typography-type-scale.svg",
    coverLightSrc: "/notes/covers/typography-type-scale-light.svg",
    coverAlt: "Minimal typography cover: large Ag glyph with baseline and scale annotations",
    summary:
      "Butterick’s four levers for readable UI copy, a five-level changelog stack, and the proofing habits that still show on product pages.",
    sections: [
      {
        title: "Four levers (Butterick)",
        paragraphs: [
          "Body text quality is mostly size, line spacing, line length, and font—everything else is polish.",
        ],
        bullets: [
          "Web body: ~15–25px; print equivalent 10–12pt.",
          "Line-height: 120–145% of font size (~1.2 titles, ~1.5–1.6 prose).",
          "Line length: 45–90 characters (spaces included); ~65ch is a safe UI default.",
          "Use a professional text font (Geist, Inter, etc.)—not Arial, Times, novelty, or most free/system faces.",
        ],
      },
      {
        title: "Hierarchy without decoration",
        bullets: [
          "Contrast with size, weight, and gray—not color, boxes, or icons.",
          "Bold or italic: little as possible; don’t combine on the same text.",
          "No underline except links.",
          "ALL CAPS: one line max; add ~5–12% letter-spacing.",
          "Prefer left-aligned rags for long copy; center sparingly.",
          "Kerning on; tabular figures (tnum) on dates, versions, and stats.",
        ],
      },
      {
        title: "Spacing & rhythm",
        bullets: [
          "Whitespace between title, lead, list, and footer is hierarchy (dense vs airy = same words, different read speed).",
          "Paragraph break: first-line indent (1–4× size) or vertical gap (4–10pt)—not both.",
          "On the web: left-align + control measure; skip justified blocks unless you hyphenate.",
        ],
      },
      {
        title: "Proofing (still visible in UI)",
        bullets: [
          "Curly quotes/apostrophes, not straight \"typing\" marks.",
          "One space after a sentence.",
          "Hyphen vs en dash vs em dash—don’t fake dashes with multiple hyphens.",
          "Proper ellipsis (…), not three spaced periods.",
          "No fake small caps; use real small caps or skip.",
        ],
      },
      {
        title: "Five levels (changelog / release note)",
        bullets: [
          "Meta — 12px-ish, muted, uppercase or small caps, tnum.",
          "Title — 32–40px semibold, ~−0.02em tracking, ~1.1–1.2 leading.",
          "Lead — 16–18px muted, ~1.5 leading, short measure.",
          "Body — 15–16px, ~1.6 leading; bold feature name + regular description.",
          "Footer / CTA — 13–14px medium; text-only link is enough.",
        ],
      },
      {
        title: "In practice",
        paragraphs: [
          "~640px block, one sans, black/white + two grays only. I compared dense (Linear) and airy (Vercel) variants at 100% zoom and kept the cleaner read.",
        ],
      },
    ],
    images: [
      {
        src: "/notes/type-only-changelog-figma.webp",
        alt: "Type-only changelog: date tag, headline, lead paragraph, three bold-led bullets, metadata, and text CTA in black and gray",
        caption: "Airy variant — single sans, grayscale only.",
        width: 900,
        height: 1024,
      },
    ],
    sources: [
      {
        label: "Summary of key rules — Butterick’s Practical Typography",
        href: "https://practicaltypography.com/summary-of-key-rules.html",
      },
      {
        label: "Practical Typography (full book)",
        href: "https://practicaltypography.com/",
      },
      {
        label: "Interactive Typography Tutorial — Learn UI Design (Erik Kennedy)",
        href: "https://www.learnui.design/tools/typography-tutorial.html",
      },
    ],
  },
];

export function getDesignNote(slug: string) {
  return designNotes.find((note) => note.slug === slug);
}

export function getAllDesignNoteSlugs() {
  return designNotes.map((note) => note.slug);
}