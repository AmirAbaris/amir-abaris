/**
 * Brand layer.
 *
 * Keep the headline aligned with the roles this portfolio targets. Preserve
 * the actual job titles in the experience timeline.
 */
export const profile = {
  name: "Amir Mahdi Zarei Nejad",
  noun: "Product Engineer",
  stackLine: "TypeScript · Next.js · Node.js · PostgreSQL · Prisma · Docker",

  /**
   * The "who am I" answer.
   */
  summary: "I own products end to end, from interface design to backend and deployment.",

  location: "Karaj, Iran",
  phone: "+98 990 809 7789",
  email: "thisisamirabaris@gmail.com",

  /** Stated once, quietly, in the closing CTA only. */
  availability: {
    open: true,
    label: "Open to product engineering roles in Karaj, Tehran, hybrid, or remote.",
  },

  links: {
    github: "https://github.com/AmirAbaris",
    linkedin: "https://www.linkedin.com/in/amir-mahdi-zarei-nejad-40005526a",
    x: "https://x.com/abaris_aa",
    youtube: "https://www.youtube.com/@abaris-aa",
    resume:
      "https://7lg03ct7vc.ufs.sh/f/PyyzXFE2HKsLCmlIsvXjNvAl2DRyo80sC76rPFXxKikgGaE5",
  },
} as const;

export const sections = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "notes", label: "Notes" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;
