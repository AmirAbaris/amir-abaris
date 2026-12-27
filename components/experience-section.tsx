"use client";

import { useId, useState } from "react";
import { ChevronDownIcon } from "lucide-react";

import { MetricText } from "@/components/metric-text";
import { experiences } from "@/lib/site-data";

export function ExperienceSection() {
  const [openCompanies, setOpenCompanies] = useState<string[]>([]);
  const baseId = useId();

  const allExpanded = openCompanies.length === experiences.length;

  const toggleRow = (company: string) => {
    setOpenCompanies((current) =>
      current.includes(company)
        ? current.filter((item) => item !== company)
        : [...current, company]
    );
  };

  const toggleAll = () => {
    setOpenCompanies(allExpanded ? [] : experiences.map((exp) => exp.company));
  };

  return (
    <section id="experience" aria-labelledby="experience-heading" className="portfolio-section">
      <div className="portfolio-section-heading">
        <h2 id="experience-heading">Experience</h2>
        <button
          type="button"
          className="portfolio-quiet-link portfolio-clickable"
          aria-expanded={allExpanded}
          onClick={toggleAll}
        >
          {allExpanded ? "Collapse all" : "Expand all"}
        </button>
      </div>

      <div className="overflow-hidden rounded-[var(--radius-surface)] border border-border bg-card shadow-[var(--shadow-sm)]">
        {experiences.map((experience, index) => {
          const isOpen = openCompanies.includes(experience.company);
          const panelId = `${baseId}-panel-${index}`;
          const isCurrent = index === 0;

          return (
            <article
              key={experience.company}
              className="border-t border-[var(--border-subtle)] first:border-t-0"
              data-state={isOpen ? "open" : "closed"}
            >
              <h3 className="m-0">
                <button
                  type="button"
                  className="grid w-full grid-cols-[6px_minmax(0,1fr)_16px] items-center gap-x-3 px-4 py-3.5 text-left [touch-action:manipulation] transition-colors duration-150 ease-[var(--ease-out)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--ring)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--band-warm)]"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleRow(experience.company)}
                >
                  <span
                    className={`size-1.5 rounded-full max-sm:mt-[7px] max-sm:self-start ${
                      isCurrent ? "bg-[var(--brand-accent)]" : "bg-[var(--border-strong)]"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="flex min-w-0 flex-col items-start gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <span className="min-w-0 leading-[1.4]">
                      <span className="font-sans text-type-ui font-medium tracking-[-0.01em] text-foreground">
                        {experience.title}
                      </span>
                      <span className="mx-1.5 text-muted-foreground/60" aria-hidden="true">
                        ·
                      </span>
                      <span className="font-sans text-type-ui font-normal text-muted-foreground">
                        {experience.company}
                      </span>
                    </span>
                    <span className="shrink-0 whitespace-nowrap font-mono text-type-caption tabular-nums text-muted-foreground">
                      {experience.duration}
                    </span>
                  </span>
                  <ChevronDownIcon
                    aria-hidden="true"
                    className={`size-4 shrink-0 transition-[transform,color] duration-200 ease-[var(--ease-out)] ${
                      isOpen ? "rotate-180 text-[var(--brand-accent)]" : "text-muted-foreground"
                    }`}
                    strokeWidth={1.7}
                  />
                </button>
              </h3>

              <div
                id={panelId}
                className={`grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-out)] ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
                aria-hidden={!isOpen}
                inert={!isOpen}
              >
                <div className="min-h-0 overflow-hidden">
                  <div className="border-t border-[var(--border-subtle)] bg-[var(--band-warm)] py-3.5 pr-4 pl-[34px]">
                    <p className="font-mono text-type-caption text-muted-foreground">
                      {experience.location}
                    </p>
                    <ul className="mt-2.5 flex max-w-[65ch] list-disc flex-col gap-2 pl-4 text-type-ui leading-[1.55] text-muted-foreground marker:text-muted-foreground/70">
                      {experience.achievements.map((achievement) => (
                        <li key={achievement}>
                          <MetricText>{achievement}</MetricText>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
