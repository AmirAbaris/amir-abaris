import { profile } from "@/lib/profile-data";
import { education, experiences, projects } from "@/lib/site-data";
import { primarySkills, skillGroups } from "@/lib/skills-data";

export type KnowledgeChunk = {
  id: string;
  text: string;
};

function stripMarkers(text: string) {
  return text.replace(/\*\*/g, "");
}

const profileChunk: KnowledgeChunk = {
  id: "profile",
  text: [
    `${profile.name} is a ${profile.noun} based in ${profile.location}.`,
    `Phone: ${profile.phone}.`,
    `Stack: ${profile.stackLine}.`,
    profile.summary,
    profile.availability.open ? profile.availability.label + "." : "",
  ]
    .filter(Boolean)
    .join(" "),
};

const linksChunk: KnowledgeChunk = {
  id: "links",
  text: `Contact and links: email ${profile.email}, phone ${profile.phone}, GitHub ${profile.links.github}, LinkedIn ${profile.links.linkedin}, X ${profile.links.x}, YouTube ${profile.links.youtube}, resume ${profile.links.resume}.`,
};

const experienceChunks: KnowledgeChunk[] = experiences.map((exp, i) => ({
  id: `experience-${i}`,
  text: stripMarkers(
    `${exp.title} at ${exp.company} (${exp.location}), ${exp.duration}. Problem: ${exp.ladder.problem} Decision: ${exp.ladder.decision} Result: ${exp.ladder.result}`,
  ),
}));

const projectChunks: KnowledgeChunk[] = projects.map((project, i) => ({
  id: `project-${i}`,
  text: stripMarkers(
    `Project "${project.title}" (${project.year}): ${project.tagline}. Role: ${project.role}. Stack: ${project.stack.join(", ")}. Problem: ${project.ladder.problem} Decision: ${project.ladder.decision} Result: ${project.ladder.result} Source: ${project.repoUrl}.${project.liveUrl ? ` Live: ${project.liveUrl}.` : ""}`,
  ),
}));

const educationChunk: KnowledgeChunk = {
  id: "education",
  text: `Education: ${education.degree} at ${education.institution} in ${education.location} (${education.duration}).`,
};

const skillsChunk: KnowledgeChunk = {
  id: "skills",
  text: [
    `Primary skills: ${primarySkills.join(", ")}.`,
    ...skillGroups.map((group) => `${group.label}: ${group.skills.join(", ")}.`),
  ].join(" "),
};

export const knowledgeBase: KnowledgeChunk[] = [
  profileChunk,
  linksChunk,
  ...experienceChunks,
  ...projectChunks,
  educationChunk,
  skillsChunk,
];
