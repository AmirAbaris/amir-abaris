"use client";

import { useState } from "react";

import { MetricText } from "@/components/metric-text";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { experiences, type Experience } from "@/lib/site-data";
import { cn } from "@/lib/utils";

function getExperienceId(experience: Experience) {
  return experience.company ?? experience.title;
}

export function ExperienceSection() {
  const [openCompanies, setOpenCompanies] = useState<string[]>([]);

  const allExpanded = openCompanies.length === experiences.length;

  const toggleAll = () => {
    setOpenCompanies(allExpanded ? [] : experiences.map(getExperienceId));
  };

  return (
    <section id="experience" aria-labelledby="experience-heading" className="portfolio-section">
      <div className="portfolio-section-heading">
        <h2 id="experience-heading">Experience</h2>
        <Button
          type="button"
          variant="ghost"
          size="xs"
          className="text-muted-foreground"
          aria-expanded={allExpanded}
          onClick={toggleAll}
        >
          {allExpanded ? "Collapse all" : "Expand all"}
        </Button>
      </div>

      <Accordion
        type="multiple"
        value={openCompanies}
        onValueChange={setOpenCompanies}
        className="border-border bg-card shadow-xs"
      >
        {experiences.map((experience, index) => {
          const isCurrent = index === 0;
          const experienceId = getExperienceId(experience);

          return (
            <AccordionItem
              key={experienceId}
              value={experienceId}
              className="border-[var(--border-subtle)] data-[state=open]:bg-transparent"
            >
              <AccordionTrigger className="px-4 py-3.5 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--band-warm)]">
                <span className="grid min-w-0 flex-1 grid-cols-[6px_minmax(0,1fr)] items-center gap-x-3">
                  <span
                    className={cn(
                      "size-1.5 rounded-full max-sm:mt-[7px] max-sm:self-start",
                      isCurrent ? "bg-[var(--brand-accent)]" : "bg-[var(--border-strong)]"
                    )}
                    aria-hidden="true"
                  />
                  <span className="flex min-w-0 flex-col items-start gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <span className="min-w-0 leading-[1.4]">
                      <span className="font-sans text-type-ui font-medium tracking-[-0.01em] text-foreground">
                        {experience.title}
                      </span>
                      {experience.company ? (
                        <>
                          <span className="mx-1.5 text-muted-foreground/60" aria-hidden="true">
                            ·
                          </span>
                          <span className="font-sans text-type-ui font-normal text-muted-foreground">
                            {experience.company}
                          </span>
                        </>
                      ) : null}
                    </span>
                    <span className="shrink-0 whitespace-nowrap font-mono text-type-caption tabular-nums text-muted-foreground">
                      {experience.duration}
                    </span>
                  </span>
                </span>
              </AccordionTrigger>

              <AccordionContent className="border-t border-[var(--border-subtle)] bg-[var(--band-warm)] py-3.5 pr-4 pl-[34px]">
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
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </section>
  );
}
