export type ClarityLadder = {
  /** Copy may emphasize metrics and key mechanisms with **double asterisks**. */
  problem: string;
  decision: string;
  result: string;
};

export type Experience = {
  title: string;
  company: string;
  location: string;
  duration: string;
  ladder: ClarityLadder;
};

export type Project = {
  title: string;
  tagline: string;
  year: string;
  role: string;
  tier: "featured" | "other";
  stack: string[];
  ladder: ClarityLadder;
  /** Short verifiable proof pill shown on the collapsed project row. */
  proofLabel?: string;
  repoUrl: string;
  /** Optional link to a live site or app store listing for the project. */
  liveUrl?: string;
  /** Show the public repository star count only when it adds useful context. */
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
    title: "Independent Developer",
    company: "Self-employed",
    location: "Karaj, Iran",
    duration: "Apr 2026 – Present",
    ladder: {
      problem:
        "Needed to prove end-to-end product engineering under real constraints including AI grading reliability, edge cryptography, and multi-tenant API mocking.",
      decision:
        "Built **Diffly** with deterministic defect evaluation and stateless BYOK, **webhook-kit** on crypto.subtle with req.clone() and replay protection, and co-built **Endpoint Forge** tenant workspaces in a **3-person team**.",
      result:
        "Shipped **Diffly** live with **30+ challenges**, published **webhook-kit** on npm with **0 dependencies**, and grew **Endpoint Forge** to **23+ GitHub stars**.",
    },
  },
  {
    title: "Frontend Engineer (Contract)",
    company: "MelkPro",
    location: "Remote",
    duration: "Aug 2025 – Jan 2026",
    ladder: {
      problem:
        "Map-based property search lagged during pan and zoom, notifications interrupted users already inside an active chat, and mobile and web UIs were diverging.",
      decision:
        "Built **viewport-based map fetching** with TanStack Query and Zustand, owned **end-to-end notifications** with active-chat suppression, cross-screen read sync, and deep linking, and unified Expo/React Native and Next.js on one shared UI library.",
      result:
        "Shipped **Melkbot** to **100+ B2B installs** on Cafe Bazaar alongside the B2C web app with responsive map search and synchronized notifications.",
    },
  },
  {
    title: "Frontend Developer",
    company: "Codinoob",
    location: "Tehran, Iran",
    duration: "Feb 2025 – Apr 2025",
    ladder: {
      problem:
        "Client web releases needed installable mobile access, predictable API caching, and production error visibility under tight delivery schedules.",
      decision:
        "Built reusable React, Next.js, and TypeScript UI modules, shipped an installable **PWA**, and wired Redux Toolkit, RTK Query caching, and **Sentry** monitoring.",
      result:
        "Delivered **2 production client apps** with shared component architecture and automated production error tracking.",
    },
  },
  {
    title: "Frontend Developer",
    company: "Nilasoft",
    location: "Remote",
    duration: "Jan 2024 – Nov 2024",
    ladder: {
      problem:
        "Legacy Angular apps had brittle reactive state, inaccessible controls, and manual regression checks across interactive maps and complex forms.",
      decision:
        "Migrated state to **Angular Signals** with structured RxJS flows, built accessible UI components and **Leaflet** maps, and added automated unit and E2E tests.",
      result:
        "Modernized production Angular workflows with automated regression coverage across maps and multi-step forms.",
    },
  },
];

export const projects: Project[] = [
  {
    title: "Diffly",
    tagline: "Code-review arena for catching real bugs in AI-generated PRs",
    year: "2026",
    role: "Independent build · Full-stack & AI",
    tier: "featured",
    proofLabel: "Live · 30+ PRs",
    stack: [
      "Next.js",
      "TypeScript",
      "Python",
      "FastAPI",
      "SQLModel",
      "Pydantic",
      "PostgreSQL",
      "Gemini",
    ],
    ladder: {
      problem:
        "AI coding agents generate pull requests faster than engineers review them, and LLM-graded practice tools give inconsistent scores while burning server API costs.",
      decision:
        "Built a **deterministic evaluation engine** in FastAPI that grades flagged lines and critique keywords against ground-truth defects with a false-positive penalty, paired with **stateless BYOK** (X-Gemini-Key) so custom challenges store no keys and cost **$0** to host.",
      result:
        "Shipped live with **30+ curated challenges** across Python, TypeScript, Go, and Rust, side-by-side staff fix debriefs, three-tier hints, and **85%+ test coverage**.",
    },
    repoUrl: "https://github.com/AmirAbaris/diffly",
    liveUrl: "https://diffly-sigma.vercel.app",
  },
  {
    title: "webhook-kit",
    tagline: "Edge-safe webhook verification that prevents raw-body HMAC failures",
    year: "2026",
    role: "Open-source build · Published on npm",
    tier: "featured",
    proofLabel: "npm · 0 deps",
    stack: ["TypeScript", "Web Crypto API", "Next.js", "Hono", "Redis", "Cloudflare KV"],
    ladder: {
      problem:
        "Parsing incoming webhooks as JSON strips whitespace and reorders keys, breaking HMAC signatures on re-serialization, while Node crypto fails on edge runtimes and naive checks consume the request body.",
      decision:
        "Built on **Web Crypto (crypto.subtle)** with automatic **req.clone().text()** raw-stream hashing so req.bodyUsed stays false, plus constant-time comparison, pluggable replay stores (Redis, Cloudflare KV), and AI rules so coding agents write safe handlers.",
      result:
        "Published **@amirabaris/webhook-kit** on npm with **0 runtime dependencies**, a 3-line handler for Next.js and Hono, and support across Node.js, Bun, Deno, Cloudflare Workers, and Fastly Compute.",
    },
    repoUrl: "https://github.com/AmirAbaris/webhook-kit",
    liveUrl: "https://webhook-kit.vercel.app",
  },
  {
    title: "Endpoint Forge",
    tagline: "Mock API workbench for shipping frontend flows before backend endpoints exist",
    year: "2026",
    role: "**3-person collaboration** · End-to-end build",
    tier: "featured",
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
        "Frontend teams stall when backend contracts are missing or unstable, and ad hoc JSON fixtures are hard to share, demo, or test with realistic status codes and latency.",
      decision:
        "Co-built a Project, Controller, and Endpoint workbench in a **3-person team**, owning username-based tenant workspace routing, bilingual English and Persian landing flows, CodeMirror JSON editing, and project-level mock server start and stop controls with configurable status codes and delays.",
      result:
        "Open-source workbench at **23+ GitHub stars** that lets frontend and QA teams call live mock endpoints without touching backend code.",
    },
    repoUrl: "https://github.com/Bytepute/endpointForge",
    liveUrl: "https://www.endpointforge.ir",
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
        "Hiring teams coordinating interviews across chat and spreadsheets hit double-bookings, timezone mismatches, and missed candidate reminders.",
      decision:
        "Built a Go scheduling engine with **timezone-aware availability windows** and configurable buffer times using pgx, sqlc, and goose, plus a separate **outbox notification worker** that retries failed email and SMS deliveries.",
      result:
        "Deployed the API and background worker with Docker, Nginx, and HTTPS, backed by OpenAPI Swagger docs and handler and database integration tests.",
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
        "Portfolio builders often leak raw ORM fields across server actions or serve stale public pages after a user saves an edit.",
      decision:
        "Isolated all Prisma queries and auth checks behind a single **server-only Data Access Layer** returning minimal DTOs (SafeUser, PublicPortfolio), and paired Next.js **use cache** with Server Action **updateTag** invalidation.",
      result:
        "Shipped JWT and Google OAuth onboarding with **read-your-own-writes** publishing so edits appear immediately on cached public pages.",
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
        "Autonomous job-apply agents can hallucinate listings or submit applications without consent, and single-model LLM setups stall under rate limits.",
      decision:
        "Grounded every response in live Jobinja tool calls on Vercel eve, added a **human-in-the-loop approval gate** before the first application in a session, and configured automatic **OpenRouter fallback model** retries on rate limits.",
      result:
        "Built a TUI and Vercel-deployable assistant that searches live listings and runs authenticated batch applications through the user's own account.",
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
        "GPS pins fail in multi-level garages and underground lots where coordinates miss the floor or landmark and cellular signal drops.",
      decision:
        "Built an **offline-first SwiftUI and SwiftData** app that saves one active parking memory locally with photo, floor, section, spot, and landmark details, using CoreLocation and MapKit only when online, in a Finglish UI.",
      result:
        "Shipped on **SibApp** with one-tap Apple Maps walking directions and **ParkedTests** unit coverage.",
    },
    repoUrl: "https://github.com/AmirAbaris/Parked",
    liveUrl: "https://sibapp.com/applications/parked",
  },
];
