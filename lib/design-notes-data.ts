import { categoryLabelsFa, designNotesFa } from "@/lib/design-notes-data-fa";
import type { NoteLocale } from "@/lib/note-locale";

export type DesignNoteCategory =
  | "typography"
  | "layout"
  | "color"
  | "motion"
  | "accessibility"
  | "ux"
  | "product";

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
  sourcesIntro?: string;
};

const categoryLabels: Record<DesignNoteCategory, string> = {
  typography: "Typography",
  layout: "Layout",
  color: "Color",
  motion: "Motion",
  accessibility: "Accessibility",
  ux: "UX",
  product: "Product",
};

export function getCategoryLabel(category: DesignNoteCategory, locale: NoteLocale = "en") {
  if (locale === "fa") {
    return categoryLabelsFa[category];
  }
  return categoryLabels[category];
}

export function getLocalizedDesignNote(note: DesignNote, locale: NoteLocale): DesignNote {
  if (locale !== "fa") {
    return note;
  }

  const fa = designNotesFa[note.slug];
  if (!fa) {
    return note;
  }

  return {
    ...note,
    title: fa.title,
    subtitle: fa.subtitle,
    summary: fa.summary,
    sections: fa.sections ?? note.sections,
    images: note.images?.map((image) => ({
      ...image,
      caption: fa.imageCaptions?.[image.src] ?? image.caption,
    })),
    sourcesIntro: fa.sourcesIntro ?? note.sourcesIntro,
  };
}

export const designNotes: DesignNote[] = [
  {
    slug: "portfolio-ui-evolution",
    title: "How this portfolio evolved from v1 to now",
    subtitle: "Interactive before/after comparison of warm alabaster paper, serif typography, and the flagship video showcase",
    date: "2026-12-27",
    category: "ux",
    coverSrc: "/notes/covers/portfolio-ui-evolution.svg",
    coverLightSrc: "/notes/covers/portfolio-ui-evolution-light.svg",
    coverAlt:
      "Split-frame UI comparison cover with a vermilion vertical divider between a dark pre-PR #7 wireframe on the left and a warm editorial card redesign on the right",
    summary:
      "A direct before/after breakdown of how this site moved from a flat pre-PR #7 dark draft to its current editorial design system with warm alabaster paper, serif typography, and a flagship video showcase.",
    sections: [],
    sources: [],
  },
  {
    slug: "failure-studies-no-users",
    title: "Why my shipped builds didn’t get users",
    subtitle: "Failure studies from building in the blind, ignoring design, and turning misses into data",
    date: "2026-12-26",
    category: "product",
    coverSrc: "/notes/covers/failure-studies-no-users.svg",
    coverLightSrc: "/notes/covers/failure-studies-no-users-light.svg",
    coverAlt:
      "Minimal product postmortem cover: seven shipped build bars against a flat pull baseline, blind-spot bars for discovery, design, and launch, and three postmortem rules",
    summary:
      "I started building my own products to transition from being “just a developer” into product engineering. Across seven shipped builds, the code worked—but almost nobody used them. Early on I took that personally. After enough reps, the sting turned into data.",
    sections: [
      {
        title: "From personal sting to data",
        paragraphs: [
          "My first reason for shipping independent products was practical: I wanted to prove I could own a product end to end, not just close frontend tickets.",
          "When an early build like Weeto didn’t get traction, it felt personal—like proof that I had missed something fundamental. After building again and again, that feeling faded and became a pattern I could actually study. Shipping code was never my bottleneck. Building in the blind was.",
        ],
      },
      {
        title: "Four mistakes that kept repeating",
        bullets: [
          "Asking AI what to build instead of talking to people. I skipped The Mom Test completely. Instead of interviewing real people about their jobs and workflows to uncover actual friction, I asked AI what to build—make no mistake—and expected a prompt to hand me a product people actually needed.",
          "Entering crowded markets without a sharp wedge. Weeto (scheduling), Shenora (portfolio builder), and Endpoint Forge (mock APIs) all competed in solved categories. Clean architecture is not a reason for someone to leave tools they already trust.",
          "Optimizing engineering before validating pull. Spending weeks on a Go/sqlc conflict engine, a server-only DAL with cache-tag revalidation, or stateless BYOK generation feels productive—until you realize you solved scale and craft problems for zero users.",
          "Posting once and calling it a launch. For most builds, distribution meant dropping a link on LinkedIn and a few Telegram channels, then moving straight to the next repo instead of sitting with early users and fixing where they bounced.",
        ],
      },
      {
        title: "The blind spot I didn’t see: design",
        paragraphs: [
          "Before transitioning into product engineering, my entire focus was code. In the product world, code is only one piece of the puzzle.",
          "Once I actually studied design fundamentals—typography, hierarchy, color, and UX rules—I looked back at my earlier shipped products and couldn’t stand them. Poor design wasn’t just a cosmetic issue; it was another major reason they failed to earn trust.",
          "You see this pattern constantly when developers build products, especially in the AI era: they let a coding agent generate a UI, agree with the first pass, and ship it without going back and forth to refine spacing, visual hierarchy, and UX details.",
          "That realization is also why I care so much about the product engineer role now. With AI agents making code fast to produce, pure coding speed stops being the differentiator. Caring about the whole product—problem discovery, design craft, and real user friction—is how you outperform builders who only care about code. My newest product in development already feels completely different because of it.",
        ],
      },
      {
        title: "The one exception: showing up in a room",
        paragraphs: [
          "Diffly broke the pattern by accident. I found a builder event where makers could present what they were working on, applied, got accepted, and shared it live.",
          "That single session gave me more real connections, honest reactions, and usable suggestions than every passive social post combined. Putting a build in front of real people—face to face—immediately exposes what a silent analytics dashboard hides.",
        ],
      },
      {
        title: "The rules I use now",
        paragraphs: [
          "This is the filter I am applying to the product I am building next:",
        ],
        bullets: [
          "Talk to people about their workflow before git init. Follow The Mom Test: ask about their actual job, where they lose time, and what they already tried—never pitch an idea first or ask AI to invent demand.",
          "Never accept the agent’s first UI pass. Treat design with the same rigor as code: iterate on hierarchy, spacing, states, and UX rules until the interface actually earns trust.",
          "Separate learning builds from products. Tools like jobinja-agent or Parked are great for exploring agents or SwiftUI, as long as I am honest that I am user #1 and not pretending they are market-validated startups.",
          "Put distribution in the spec. Know which rooms, communities, or five specific people will try v0 before choosing the database or framework.",
          "Use a boring stack until pull exists. Earn the right to optimize architecture after real users hit a real bottleneck.",
          "Stay after deploy. A live URL is step one, not the finish line.",
        ],
      },
    ],
    sources: [
      {
        label: "The Mom Test — Rob Fitzpatrick",
        href: "https://www.momtestbook.com/",
      },
      {
        label: "Right Kind of Wrong: The Science of Failing Well — Amy C. Edmondson",
        href: "https://www.hbs.edu/faculty/Pages/item.aspx?num=64026",
      },
    ],
    sourcesIntro: "Books and frameworks referenced in this note.",
  },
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