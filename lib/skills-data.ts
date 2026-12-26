export type SkillGroup = {
  label: string;
  skills: string[];
};

/** Core technologies used in the portfolio chat's background context. */
export const primarySkills = [
  "TypeScript",
  "Next.js",
  "React",
  "Expo",
  "Node.js",
  "NestJS",
  "Python",
  "FastAPI",
  "PostgreSQL",
  "Prisma",
  "Drizzle",
  "Tailwind CSS",
  "shadcn/ui",
  "Docker",
  "Paper",
] as const;

export const skillGroups: SkillGroup[] = [
  {
    label: "Frontend",
    skills: ["TypeScript", "React", "Next.js", "Expo", "Tailwind CSS", "shadcn/ui"],
  },
  {
    label: "Backend & Data",
    skills: ["Node.js", "NestJS", "Python", "FastAPI", "PostgreSQL", "Prisma", "Drizzle"],
  },
  {
    label: "Design & Infra",
    skills: ["Paper", "Docker"],
  },
];

export const skillIcons: Record<string, string> = {
  TypeScript: "typescript",
  React: "react",
  "Next.js": "nextdotjs",
  Expo: "expo",
  "Tailwind CSS": "tailwindcss",
  "shadcn/ui": "shadcnui",
  "Node.js": "nodedotjs",
  NestJS: "nestjs",
  Python: "python",
  FastAPI: "fastapi",
  PostgreSQL: "postgresql",
  Prisma: "prisma",
  Drizzle: "drizzle",
  Paper: "paper",
  Docker: "docker",
};
