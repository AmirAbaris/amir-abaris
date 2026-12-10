import Image from "next/image";
import {
  BracesIcon,
  CircleHelpIcon,
  DatabaseIcon,
  FlaskConicalIcon,
  LayersIcon,
  RadioIcon,
  SearchCodeIcon,
  ShieldCheckIcon,
  ZapIcon,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { skillGroups, skillIcons } from "@/lib/skills-data";

const coloredSkillIcons = new Set(["reactnative", "zustand", "nativewind", "docker", "tanstackquery"]);

export function SkillsSection() {
  const fallbackIcons: Record<string, LucideIcon> = {
    "Design Systems": LayersIcon,
    FastAPI: ZapIcon,
    SQLModel: DatabaseIcon,
    Pydantic: ShieldCheckIcon,
    "RAG & Vector Search": SearchCodeIcon,
    pytest: FlaskConicalIcon,
    RxJS: RadioIcon,
    "Redux Toolkit": BracesIcon,
    "RTK Query": RadioIcon,
    "REST APIs": BracesIcon,
    WebSockets: RadioIcon,
  };

  return (
    <section id="skills" aria-labelledby="skills-heading" className="portfolio-section">
      <div className="portfolio-section-heading">
        <h2 id="skills-heading">Skills</h2>
      </div>
      <dl className="portfolio-skills-list">
        {skillGroups.map((group) => (
          <div key={group.label} className="portfolio-skill-row">
            <dt>{group.label}</dt>
            <dd>
              {group.skills.map((skill) => (
                <span key={skill} className="portfolio-skill-chip">
                  {skillIcons[skill] ? (
                    <Image
                      src={`/icons/skills/${skillIcons[skill]}.svg`}
                      alt=""
                      aria-hidden="true"
                      width={16}
                      height={16}
                      className={`portfolio-skill-icon ${coloredSkillIcons.has(skillIcons[skill]) ? "" : "dark:invert"}`}
                    />
                  ) : (() => {
                    const Icon = fallbackIcons[skill] ?? CircleHelpIcon;
                    return <Icon aria-hidden="true" className="portfolio-skill-icon-fallback" />;
                  })()}
                  {skill}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
