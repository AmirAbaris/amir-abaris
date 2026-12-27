import { uxLawGroupsFa, uxLawsFa } from "@/lib/laws-of-ux-data-fa";
import type { NoteLocale } from "@/lib/note-locale";

export type LawGroupId =
  | "perception"
  | "decisions"
  | "memory-motivation"
  | "systems";

export type LawId =
  | "proximity"
  | "similarity"
  | "common-region"
  | "uniform-connectedness"
  | "pragnanz"
  | "von-restorff"
  | "selective-attention"
  | "aesthetic-usability"
  | "hicks"
  | "choice-overload"
  | "fitts"
  | "doherty-threshold"
  | "jakobs"
  | "mental-model"
  | "paradox-of-active-user"
  | "postels"
  | "millers"
  | "chunking"
  | "working-memory"
  | "cognitive-load"
  | "serial-position"
  | "zeigarnik"
  | "peak-end"
  | "goal-gradient"
  | "flow"
  | "teslers"
  | "occams-razor"
  | "pareto-principle"
  | "parkinsons"
  | "cognitive-bias";

export type UxLaw = {
  id: LawId;
  name: string;
  group: LawGroupId;
  explanation: string;
  example: string;
};

export type UxLawGroup = {
  id: LawGroupId;
  title: string;
  description: string;
};

export const UX_LAWS_SOURCE = {
  name: "Laws of UX",
  author: "Jon Yablonski",
  href: "https://lawsofux.com/",
} as const;

export const uxLawGroups: UxLawGroup[] = [
  {
    id: "perception",
    title: "Perception",
    description: "How eyes group and spot elements before you even read them.",
  },
  {
    id: "decisions",
    title: "Decisions",
    description: "How people pick an option, judge speed, and expect interfaces to behave.",
  },
  {
    id: "memory-motivation",
    title: "Memory & motivation",
    description: "What people hold in mind and what keeps them finishing a task.",
  },
  {
    id: "systems",
    title: "Systems",
    description: "Where complexity belongs, what to cut, and how bias shapes judgment.",
  },
];

export const uxLaws: UxLaw[] = [
  {
    id: "proximity",
    name: "Law of Proximity",
    group: "perception",
    explanation: "Things placed close together feel related, even without borders or labels.",
    example: "Figma sits each input right under its label so pairs stay obvious.",
  },
  {
    id: "similarity",
    name: "Law of Similarity",
    group: "perception",
    explanation: "Items that share a shape, size, or color look like they work the same way.",
    example: "GitHub styles every clickable tag the same way so badges read as filters.",
  },
  {
    id: "common-region",
    name: "Law of Common Region",
    group: "perception",
    explanation: "Putting items inside one shared box makes them feel like a single group.",
    example: "Linear wraps each issue card in a clean border to separate metadata.",
  },
  {
    id: "uniform-connectedness",
    name: "Law of Uniform Connectedness",
    group: "perception",
    explanation: "Elements joined by a line or connector feel linked more strongly than nearby items.",
    example: "GitHub draws a vertical line between commit nodes to show branch history.",
  },
  {
    id: "pragnanz",
    name: "Law of Prägnanz",
    group: "perception",
    explanation: "People naturally turn complex shapes into the simplest form their brain can read.",
    example: "Google Maps turns messy roads into simple colored lines you can scan fast.",
  },
  {
    id: "von-restorff",
    name: "Von Restorff Effect",
    group: "perception",
    explanation: "When several items look alike, the one that looks different gets noticed first.",
    example: "Stripe highlights one pricing tier with a strong border to guide the eye.",
  },
  {
    id: "selective-attention",
    name: "Selective Attention",
    group: "perception",
    explanation: "People focus on what helps their current goal and tune out the rest.",
    example: "Raycast dims the desktop behind its search bar so you focus on typing.",
  },
  {
    id: "aesthetic-usability",
    name: "Aesthetic-Usability Effect",
    group: "perception",
    explanation: "Clean, polished designs feel easier to use and make small flaws easier to forgive.",
    example: "Apple Settings uses crisp spacing so deep system menus still feel calm.",
  },
  {
    id: "hicks",
    name: "Hick's Law",
    group: "decisions",
    explanation: "More options mean a slower decision. Cut choices to help people act faster.",
    example: "Google Search opens with one input box instead of a wall of filters.",
  },
  {
    id: "choice-overload",
    name: "Choice Overload",
    group: "decisions",
    explanation: "Too many similar options make people freeze up or walk away without picking.",
    example: "Netflix surfaces one featured row instead of asking you to browse everything.",
  },
  {
    id: "fitts",
    name: "Fitts's Law",
    group: "decisions",
    explanation: "Bigger and closer targets are faster and easier to click or tap.",
    example: "Spotify makes the play button huge so you can hit it without looking.",
  },
  {
    id: "doherty-threshold",
    name: "Doherty Threshold",
    group: "decisions",
    explanation: "Keep responses under 400ms so the interface feels instant and keeps people engaged.",
    example: "Linear updates issue status immediately before the server reply even comes back.",
  },
  {
    id: "jakobs",
    name: "Jakob's Law",
    group: "decisions",
    explanation: "People spend most of their time on other sites, so familiar layouts feel effortless.",
    example: "Shopify stores put the cart icon in the top right where shoppers expect it.",
  },
  {
    id: "mental-model",
    name: "Mental Model",
    group: "decisions",
    explanation: "People bring habits from the real world and expect your UI to match them.",
    example: "macOS uses folders and a trash can so file actions need zero explanation.",
  },
  {
    id: "paradox-of-active-user",
    name: "Paradox of the Active User",
    group: "decisions",
    explanation: "People skip manuals and start clicking right away, so guidance must live in the UI.",
    example: "Notion drops a starter checklist on your first page instead of a long guide.",
  },
  {
    id: "postels",
    name: "Postel's Law",
    group: "decisions",
    explanation: "Accept messy input from users, but keep your own output clean and consistent.",
    example: "Stripe card inputs accept spaces or dashes and format the number automatically.",
  },
  {
    id: "millers",
    name: "Miller's Law",
    group: "memory-motivation",
    explanation: "Most people can only hold about seven items in short-term memory at once.",
    example: "Slack caps its main sidebar sections so you are not scanning twenty groups.",
  },
  {
    id: "chunking",
    name: "Chunking",
    group: "memory-motivation",
    explanation: "Breaking long strings into small groups makes them much easier to read and remember.",
    example: "Apple formats verification codes as 123 456 instead of six jammed digits.",
  },
  {
    id: "working-memory",
    name: "Working Memory",
    group: "memory-motivation",
    explanation: "People juggle only a few facts at once, so keep needed info visible on screen.",
    example: "Amazon keeps your cart total visible while you pick a shipping address.",
  },
  {
    id: "cognitive-load",
    name: "Cognitive Load",
    group: "memory-motivation",
    explanation: "Every extra field, rule, or visual detail burns mental energy users need for their task.",
    example: "Airbnb splits checkout into short steps instead of one giant booking form.",
  },
  {
    id: "serial-position",
    name: "Serial Position Effect",
    group: "memory-motivation",
    explanation: "People remember the first and last items in a list best, not the middle.",
    example: "Instagram puts Home first and Profile last in its bottom navigation bar.",
  },
  {
    id: "zeigarnik",
    name: "Zeigarnik Effect",
    group: "memory-motivation",
    explanation: "Unfinished tasks stick in people's heads much better than finished ones.",
    example: "LinkedIn shows a profile strength bar so you feel pulled to finish it.",
  },
  {
    id: "peak-end",
    name: "Peak-End Rule",
    group: "memory-motivation",
    explanation: "People judge an entire flow by its sharpest moment and how it ends.",
    example: "Mailchimp celebrates a sent campaign with a high-five animation at the end.",
  },
  {
    id: "goal-gradient",
    name: "Goal-Gradient Effect",
    group: "memory-motivation",
    explanation: "People speed up and try harder as they get closer to finishing a goal.",
    example: "Duolingo highlights the last two steps of a lesson to push you through.",
  },
  {
    id: "flow",
    name: "Flow",
    group: "memory-motivation",
    explanation: "People stay absorbed when challenge matches skill, neither boring nor too hard.",
    example: "Figma keeps canvas tools quiet so you stay in the zone.",
  },
  {
    id: "teslers",
    name: "Tesler's Law",
    group: "systems",
    explanation: "Complexity never vanishes. Move it into the system, not the user.",
    example: "Google Calendar parses 'Lunch Friday 1pm' to skip five dropdowns.",
  },
  {
    id: "occams-razor",
    name: "Occam's Razor",
    group: "systems",
    explanation: "When two solutions work equally well, pick the simpler one.",
    example: "Vercel deploys from a Git push instead of long config files.",
  },
  {
    id: "pareto-principle",
    name: "Pareto Principle",
    group: "systems",
    explanation: "Roughly 80% of results come from 20% of features, so nail the core path first.",
    example: "VS Code puts search and file switching front and center for daily work.",
  },
  {
    id: "parkinsons",
    name: "Parkinson's Law",
    group: "systems",
    explanation: "A task stretches to fill whatever time or space you give it.",
    example: "Calendly defaults meetings to 15 or 30 minutes so calls stay focused.",
  },
  {
    id: "cognitive-bias",
    name: "Cognitive Bias",
    group: "systems",
    explanation: "Mental shortcuts shape how people judge defaults, labels, and prices.",
    example: "Billing pages pre-select annual plans because most people keep defaults.",
  },
];

export function getLawsByGroup(group: LawGroupId, locale: NoteLocale = "en"): UxLaw[] {
  const list = uxLaws.filter((law) => law.group === group);
  if (locale !== "fa") {
    return list;
  }

  return list.map((law) => {
    const fa = uxLawsFa[law.id];
    return fa
      ? {
          ...law,
          name: fa.name,
          explanation: fa.explanation,
          example: fa.example,
        }
      : law;
  });
}

export function getLocalizedLawGroups(locale: NoteLocale = "en"): UxLawGroup[] {
  if (locale !== "fa") {
    return uxLawGroups;
  }

  return uxLawGroups.map((group) => {
    const fa = uxLawGroupsFa[group.id];
    return fa
      ? {
          ...group,
          title: fa.title,
          description: fa.description,
        }
      : group;
  });
}
