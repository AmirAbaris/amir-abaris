/**
 * Brand layer.
 *
 * Keep the headline aligned with the roles this portfolio targets. Preserve
 * the actual job titles in the experience timeline.
 */
export const profile = {
  name: "Amir Mahdi Zarei Nejad",
  noun: "Software Engineer",
  stackLine: "TypeScript · Node.js · Next.js · PostgreSQL · Python · Go",

  /**
   * The "who am I" answer.
   */
  summary:
    "I build and ship products end to end—from web platforms and APIs to AI agents and open-source tools. I work natively with AI to move fast, backed by the systems thinking to keep what ships solid.",

  location: "Karaj, Iran",
  phone: "+98 990 809 7789",
  email: "thisisamirabaris@gmail.com",

  /** Stated once, quietly, in the closing CTA only. */
  availability: {
    open: true,
    label: "Open to full-stack and applied-AI product roles in Karaj, Tehran, hybrid, or remote.",
  },

  links: {
    github: "https://github.com/AmirAbaris",
    linkedin: "https://www.linkedin.com/in/amir-mahdi-zarei-nejad-40005526a",
    x: "https://x.com/abaris_aa",
    youtube: "https://www.youtube.com/@abaris-aa",
    resume:
      "https://7lg03ct7vc.ufs.sh/f/PyyzXFE2HKsLeukmxFfz3uvjGkPSI9OpnRLAoZmrJKwQTiXb",
  },
} as const;

export const sections = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;
