"use client";

import { useState } from "react";
import { ChevronDownIcon } from "lucide-react";

import { MetricText } from "@/components/metric-text";
import { experiences } from "@/lib/site-data";

export function ExperienceSection() {
  const [expanded, setExpanded] = useState(true);

  return (
    <section id="experience" aria-labelledby="experience-heading">
      <div className="pixel-section-heading">
        <h2 id="experience-heading">Experience</h2>
        <span className="pixel-section-line" aria-hidden="true" />
        <button
          type="button"
          className="pixel-btn pixel-btn-secondary h-7 px-2.5 text-[11px]"
          aria-expanded={expanded}
          aria-controls="experience-timeline"
          onClick={() => setExpanded((value) => !value)}
        >
          <span>{expanded ? "Compact" : "Full Log"}</span>
          <ChevronDownIcon
            aria-hidden="true"
            className={`size-3 transition-transform duration-150 ${expanded ? "rotate-180" : ""}`}
            strokeWidth={2}
          />
        </button>
      </div>

      <ol
        id="experience-timeline"
        className="relative flex flex-col gap-5 pl-6 before:absolute before:top-4 before:bottom-4 before:left-[5px] before:w-[2px] before:bg-border"
      >
        {experiences.map((experience, index) => (
          <li key={experience.company} className="relative">
            <span
              className={`absolute top-5 -left-6 size-3 border-2 border-background ${
                index === 0 ? "bg-signal" : "bg-border-strong"
              }`}
              aria-hidden="true"
            />
            <article className="pixel-panel p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-pixel text-sm text-foreground sm:text-base">
                  {experience.title}
                </h3>
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  {experience.duration}
                </span>
              </div>

              <p className="mt-1 font-mono text-xs text-muted-foreground">
                <span className="font-semibold text-foreground/85">{experience.company}</span>
                {" · "}
                {experience.location}
              </p>

              {expanded ? (
                <ul className="mt-3.5 space-y-2 border-t-2 border-dashed border-border pt-3.5 text-[13px] leading-[1.6] text-muted-foreground">
                  {experience.achievements.map((achievement) => (
                    <li key={achievement} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 size-1.5 shrink-0 bg-foreground"
                        aria-hidden="true"
                      />
                      <span>
                        <MetricText>{achievement}</MetricText>
                      </span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
