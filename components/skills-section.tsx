import Image from "next/image";
import { CircleHelpIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { skillGroups, skillIcons } from "@/lib/skills-data";
import { cn } from "@/lib/utils";

const coloredSkillIcons = new Set(["docker"]);

export function SkillsSection() {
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
                <Badge
                  key={skill}
                  variant="outline"
                  className="portfolio-skill-chip h-auto"
                >
                  {skillIcons[skill] ? (
                    <Image
                      src={`/icons/skills/${skillIcons[skill]}.svg`}
                      alt=""
                      aria-hidden="true"
                      width={15}
                      height={15}
                      className={cn(
                        "portfolio-skill-icon",
                        !coloredSkillIcons.has(skillIcons[skill]) && "dark:invert"
                      )}
                    />
                  ) : (
                    <CircleHelpIcon aria-hidden="true" className="portfolio-skill-icon-fallback" />
                  )}
                  {skill}
                </Badge>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
