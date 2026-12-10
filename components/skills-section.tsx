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

const COLORED_SKILL_ICONS = new Set(["reactnative", "zustand", "nativewind"]);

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

export function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-heading">
      <div className="pixel-section-heading">
        <h2 id="skills-heading">Skills</h2>
        <span className="pixel-section-line" aria-hidden="true" />
      </div>

      <div className="pixel-panel p-5">
        <dl className="flex flex-col gap-5">
          {skillGroups.map((group) => (
            <div key={group.label}>
              <dt className="mb-2.5 font-pixel text-xs uppercase tracking-[0.06em] text-muted-foreground">
                {group.label}
              </dt>
              <dd className="flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const iconSlug = skillIcons[skill];
                  const isColored = iconSlug ? COLORED_SKILL_ICONS.has(iconSlug) : false;

                  return (
                    <span key={skill} className="pixel-chip font-mono text-xs">
                      {iconSlug ? (
                        <Image
                          src={`/icons/skills/${iconSlug}.svg`}
                          alt=""
                          aria-hidden="true"
                          width={14}
                          height={14}
                          className={`size-3.5 shrink-0 object-contain ${
                            isColored ? "" : "dark:invert"
                          }`}
                        />
                      ) : (
                        (() => {
                          const Icon = fallbackIcons[skill] ?? CircleHelpIcon;
                          return (
                            <Icon
                              aria-hidden="true"
                              className="size-3.5 shrink-0 text-muted-foreground"
                              strokeWidth={1.8}
                            />
                          );
                        })()
                      )}
                      <span>{skill}</span>
                    </span>
                  );
                })}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
