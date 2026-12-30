export type ClarityLadder = {
  /** Copy may emphasize metrics and key mechanisms with **double asterisks**. */
  problem: string;
  decision: string;
  result: string;
};

export type Experience = {
  title: string;
  company?: string;
  location: string;
  duration: string;
  /** Outcome-first bullets; emphasize metrics and constraints with **double asterisks**. */
  achievements: string[];
};

export type ProjectDemo = {
  src: string;
  poster: string;
  width: number;
  height: number;
  label: string;
};

export type ProjectScreenshot = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type ProjectStage =
  | { kind: "video"; demo: ProjectDemo }
  | { kind: "gallery"; screenshots: ProjectScreenshot[]; label: string };

export type Project = {
  title: string;
  tagline: string;
  year: string;
  role: string;
  tier: "featured" | "other";
  stack: string[];
  ladder: ClarityLadder;
  repoUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  proof?: string;
  installCommand?: string;
  stage?: ProjectStage;
  showGitHubStars?: boolean;
  previewImage?: string;
};

export type Education = {
  degree: string;
  institution: string;
  location: string;
  duration: string;
};

export const education: Education = {
  degree: "Bachelor of Science in Computer Science",
  institution: "Azad University",
  location: "Karaj, Iran",
  duration: "2023 – Present",
};

export const experiences: Experience[] = [
  {
    title: "Product Engineer",
    location: "Karaj, Iran",
    duration: "Apr 2026 – Present",
    achievements: [
      "Shipped **Diffly** live with **41 code-review challenges** across **6 languages**, a **streaming Agent Coach** that diagnoses review blind spots and generates targeted drills, deterministic defect scoring, and encrypted multi-provider BYOK (**85%+ test coverage**).",
      "Published **@amirabaris/webhook-kit** on npm with **0 dependencies**, fixing raw-body HMAC failures across Node, Bun, Deno, and Edge via crypto.subtle and req.clone().",
      "Co-built **Endpoint Forge** (**23+ GitHub stars**) in a **3-person team**, owning tenant workspace routing, bilingual flows, and mock server controls.",
    ],
  },
  {
    title: "Frontend Engineer (Contract)",
    company: "MelkPro",
    location: "Remote",
    duration: "Aug 2025 – Jan 2026",
    achievements: [
      "Shipped **Melkbot** to **100+ B2B installs** on Cafe Bazaar (Expo/React Native) and the B2C Next.js web app from one shared UI library.",
      "Eliminated map pan and zoom lag by building **viewport-based map fetching** with TanStack Query and Zustand.",
      "Cut chat notification spam by owning **active-chat suppression**, cross-screen read sync, and deep linking.",
    ],
  },
  {
    title: "Frontend Developer",
    company: "Codinoob",
    location: "Tehran, Iran",
    duration: "Feb 2025 – Apr 2025",
    achievements: [
      "Delivered **2 production client apps** in React, Next.js, and TypeScript, including an installable **PWA** and shared UI modules.",
      "Wired Redux Toolkit, RTK Query caching, and **Sentry** monitoring to stabilize client releases and surface production errors early.",
    ],
  },
  {
    title: "Frontend Developer",
    company: "Nilasoft",
    location: "Remote",
    duration: "Jan 2024 – Nov 2024",
    achievements: [
      "Modernized production Angular apps with **Angular Signals**, structured RxJS state flows, and accessible UI components.",
      "Shipped interactive **Leaflet** maps and multi-step forms backed by automated unit and E2E regression tests.",
    ],
  },
];

export const projects: Project[] = [
  {
    title: "Melkbot",
    tagline:
      "B2B real-estate agent network on Cafe Bazaar with voice-first requests, regional feeds, and instant deal handoff",
    year: "2025",
    role: "Frontend Engineer · MelkPro (Contract)",
    tier: "featured",
    proof: "100+ B2B installs",
    stack: ["Expo", "React Native", "TypeScript", "Next.js", "TanStack Query", "Zustand"],
    ladder: {
      problem:
        "Regional real-estate agents trade listings across noisy messaging groups where deals get buried and map browsing lags on mobile.",
      decision:
        "Built the **Expo / React Native** mobile app and B2C **Next.js** web app from a shared UI library, with **viewport-based map fetching** (TanStack Query + Zustand) and **active-chat notification suppression**.",
      result:
        "Shipped to **100+ active B2B installs** on **Cafe Bazaar**, giving agents voice-recorded property requests, real-time regional feeds, and cross-screen read sync.",
    },
    liveUrl: "https://cafebazaar.ir/app/com.melkbot.android?l=en",
    liveLabel: "Cafe Bazaar",
    previewImage: "/images/melkbot/feed.jpg",
    stage: {
      kind: "gallery",
      label:
        "Melkbot mobile app screens showing regional property feed, voice request capture, and listing detail with audio notes",
      screenshots: [
        {
          src: "/images/melkbot/feed.jpg",
          alt: "Melkbot regional property feed showing live agent listings and filters",
          caption: "Live regional feed",
          width: 864,
          height: 1821,
        },
        {
          src: "/images/melkbot/voice-request.jpg",
          alt: "Melkbot voice-first property request capture screen with audio recorder",
          caption: "Voice-first request",
          width: 864,
          height: 1821,
        },
        {
          src: "/images/melkbot/listing-detail.jpg",
          alt: "Melkbot listing detail screen with property specs and embedded audio notes",
          caption: "Listing detail & audio",
          width: 941,
          height: 1672,
        },
      ],
    },
  },
  {
    title: "Diffly",
    tagline: "Agentic code-review arena with a streaming AI coach and deterministic PR scoring",
    year: "2026",
    role: "Independent build · Full-stack & AI",
    tier: "featured",
    stack: [
      "Next.js",
      "TypeScript",
      "Vercel AI SDK",
      "Python",
      "FastAPI",
      "SQLModel",
      "Pydantic",
      "PostgreSQL",
    ],
    ladder: {
      problem:
        "Engineers drill LeetCode to write code, but with AI agents writing most code, catching bugs in diffs is the real skill gap.",
      decision:
        "Built a **streaming Agent Coach** (blind-spot analysis, debriefs, custom drill generation) with a **deterministic FastAPI grader** and **AES-256-GCM BYOK** (**$0** server LLM cost).",
      result:
        "Live with **41 challenges** across **6 languages**, multi-provider BYOK (Gemini, OpenAI, Anthropic), and **85%+ test coverage**.",
    },
    repoUrl: "https://github.com/AmirAbaris/diffly",
    liveUrl: "https://diffly-sigma.vercel.app",
    stage: {
      kind: "video",
      demo: {
        src: "https://ytl5th3czs2wdcnx.public.blob.vercel-storage.com/videos/diffly-demo.mp4?v=2",
        poster: "/videos/diffly-poster.jpg",
        width: 1280,
        height: 800,
        label: "Diffly walkthrough showing code-review diff flagging, deterministic scoring, and Agent Coach",
      },
    },
  },
  {
    title: "webhook-kit",
    tagline: "Edge-safe webhook verification with zero stream lock and AGENTS.md guardrails",
    year: "2026",
    role: "Open-source build · Published on npm",
    tier: "featured",
    stack: ["TypeScript", "Web Crypto API", "Next.js", "Hono", "Redis", "Cloudflare KV"],
    ladder: {
      problem:
        "JSON parsing breaks webhook HMAC signatures, Node crypto fails on Edge, and naive checks consume the body stream.",
      decision:
        "Built on **crypto.subtle** with **req.clone()** raw hashing, constant-time compare, Redis/KV replay stores, and AI agent rules.",
      result:
        "Published on **npm** with **0 dependencies**, a 3-line Next.js/Hono handler, and Node, Bun, Deno, and Workers support.",
    },
    repoUrl: "https://github.com/AmirAbaris/webhook-kit",
    liveUrl: "https://webhook-kit.vercel.app",
    liveLabel: "Read docs",
    installCommand: "npm i @amirabaris/webhook-kit",
  },
  {
    title: "Endpoint Forge",
    tagline: "Mock API workbench for shipping frontend flows before backend endpoints exist",
    year: "2026",
    role: "**3-person collaboration** · End-to-end build",
    tier: "other",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "TanStack Query",
      "NestJS",
      "PostgreSQL",
      "Drizzle ORM",
      "Docker",
    ],
    ladder: {
      problem:
        "Frontend teams stall without backend APIs, and static JSON fixtures cannot test real status codes or latency.",
      decision:
        "Co-built a **3-person** mock API workbench, owning tenant workspace routing, CodeMirror JSON editing, and mock server controls.",
      result:
        "Open-source at **23+ GitHub stars**, letting frontend and QA teams call live mock endpoints without backend code.",
    },
    repoUrl: "https://github.com/Bytepute/endpointForge",
    showGitHubStars: true,
    previewImage: "/images/endpoint-forge.jpg",
  },
  {
    title: "Weeto",
    tagline: "Conflict-aware interview scheduling API and notification worker",
    year: "2026",
    role: "Independent build · Backend & web",
    tier: "other",
    stack: [
      "Go",
      "PostgreSQL",
      "sqlc",
      "pgx",
      "goose",
      "Next.js",
      "TypeScript",
      "Docker",
      "Nginx",
    ],
    ladder: {
      problem:
        "Hiring teams scheduling interviews over chat and spreadsheets hit double-bookings, timezone mismatches, and missed candidate reminders.",
      decision:
        "Built a Go scheduling engine with **timezone-aware windows** and buffer times using pgx, sqlc, and goose, plus a separate **outbox worker** that retries failed email and SMS sends.",
      result:
        "Deployed the API and worker with Docker, Nginx, and HTTPS, backed by OpenAPI Swagger docs and database integration tests.",
    },
    repoUrl: "https://github.com/AmirAbaris/weeto-backend",
    previewImage: "/images/weeto.jpg",
  },
  {
    title: "Shenora",
    tagline: "No-code portfolio builder with a server-only DAL and instant cache invalidation",
    year: "2026",
    role: "Independent build · Full-stack product",
    tier: "other",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "shadcn/ui"],
    ladder: {
      problem:
        "Portfolio builders often leak raw ORM fields across server actions or serve stale public pages after a user saves edits.",
      decision:
        "Isolated Prisma queries and auth behind a single **server-only DAL** returning minimal DTOs, and paired Next.js **use cache** with Server Action **updateTag** invalidation.",
      result:
        "Shipped JWT and Google OAuth onboarding with **read-your-own-writes** publishing on cached public pages.",
    },
    repoUrl: "https://github.com/AmirAbaris/shenora",
    previewImage: "/images/shenora.jpg",
  },
  {
    title: "jobinja-agent",
    tagline: "Job-search and apply agent grounded in live Jobinja tool calls",
    year: "2026",
    role: "Independent build · Agent workflow",
    tier: "other",
    stack: ["TypeScript", "Vercel Eve", "OpenRouter", "AI Agents"],
    ladder: {
      problem:
        "Autonomous job-apply agents can hallucinate listings or spam applications without consent, and single-model setups stall on rate limits.",
      decision:
        "Grounded every answer in live Jobinja tool calls on Vercel eve, added a **human-in-the-loop approval gate** before the first application, and wired **OpenRouter fallback** retries.",
      result:
        "Built a TUI and Vercel-deployable assistant that searches live listings and runs authenticated batch applications safely.",
    },
    repoUrl: "https://github.com/AmirAbaris/jobinja-agent",
  },
  {
    title: "Parked",
    tagline: "Offline-first native iOS app on SibApp for saving rich parking memories",
    year: "2026",
    role: "Independent build · iOS app",
    tier: "other",
    stack: ["Swift", "SwiftUI", "SwiftData", "CoreLocation", "MapKit"],
    ladder: {
      problem:
        "GPS pins fail in multi-level garages and underground lots where coordinates miss the floor or landmark and signal drops.",
      decision:
        "Built an **offline-first SwiftUI and SwiftData** app saving photo, floor, section, spot, and landmark locally, using CoreLocation and MapKit only when online, in a Finglish UI.",
      result:
        "Shipped on **SibApp** with one-tap Apple Maps walking directions and **ParkedTests** unit coverage.",
    },
    repoUrl: "https://github.com/AmirAbaris/Parked",
    liveUrl: "https://sibapp.com/applications/parked",
    liveLabel: "SibApp",
  },
];
