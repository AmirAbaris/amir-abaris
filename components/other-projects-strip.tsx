"use client";

import { Fragment, useId, useState } from "react";
import Link from "next/link";
import { ArrowUpRightIcon, StarIcon } from "lucide-react";

import { ClarityLadderList } from "@/components/clarity-ladder";
import { ProjectStackIcons } from "@/components/project-stack-icons";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible";
import type { Project } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function OtherProjectsStrip({
  projects,
  endpointStars = null,
}: {
  projects: Project[];
  endpointStars?: number | null;
}) {
  const [selectedTitle, setSelectedTitle] = useState<string | null>(null);
  const [lastActiveTitle, setLastActiveTitle] = useState<string | null>(null);
  const drawerId = useId();

  if (projects.length === 0) return null;

  const isOpen = selectedTitle !== null;
  const displayedProject =
    projects.find((project) => project.title === (selectedTitle ?? lastActiveTitle)) ?? null;

  const handleSelect = (title: string) => {
    setSelectedTitle((current) => {
      if (current === title) return null;
      setLastActiveTitle(title);
      return title;
    });
  };

  return (
    <div className="portfolio-other-projects">
      <div className="portfolio-other-projects-row">
        <span className="portfolio-other-projects-label">Other projects</span>
        <div className="portfolio-other-projects-list" role="group" aria-label="Other projects">
          {projects.map((project, index) => {
            const isSelected = project.title === selectedTitle;
            return (
              <Fragment key={project.title}>
                {index > 0 ? (
                  <span className="portfolio-other-projects-sep" aria-hidden="true">
                    ·
                  </span>
                ) : null}
                <Button
                  type="button"
                  variant="ghost"
                  size="xs"
                  className={cn(
                    "portfolio-other-project-trigger aria-expanded:bg-[var(--brand-accent-soft)] aria-expanded:text-[var(--brand-accent)] hover:aria-expanded:bg-[var(--brand-accent-soft)] hover:aria-expanded:text-[var(--brand-accent)]",
                    isSelected && "is-active"
                  )}
                  aria-expanded={isSelected}
                  aria-controls={drawerId}
                  onClick={() => handleSelect(project.title)}
                >
                  <span>{project.title}</span>
                  {project.showGitHubStars && endpointStars ? (
                    <span
                      className="portfolio-other-project-stars"
                      aria-label={`${endpointStars} GitHub stars`}
                    >
                      <StarIcon aria-hidden="true" className="size-3 shrink-0" />
                      <span>{endpointStars}</span>
                    </span>
                  ) : null}
                </Button>
              </Fragment>
            );
          })}
        </div>
      </div>

      <Collapsible open={isOpen}>
        <CollapsibleContent id={drawerId}>
          {displayedProject ? (
            <Card size="sm" className="portfolio-other-project-drawer mt-3 py-0">
              <CardContent className="flex flex-col gap-3 px-4 py-3.5">
                <div className="flex w-full flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="text-type-ui leading-[1.5] text-muted-foreground">
                    <strong className="font-medium text-foreground">
                      {displayedProject.title}.
                    </strong>{" "}
                    {displayedProject.tagline}
                  </p>
                  <div className="portfolio-other-project-links">
                    {displayedProject.repoUrl ? (
                      <Button variant="ghost" size="xs" asChild>
                        <Link
                          href={displayedProject.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Source
                          <ArrowUpRightIcon aria-hidden="true" data-icon="inline-end" />
                        </Link>
                      </Button>
                    ) : null}
                    {displayedProject.liveUrl ? (
                      <Button variant="ghost" size="xs" asChild>
                        <Link
                          href={displayedProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {displayedProject.liveLabel ?? "Live"}
                          <ArrowUpRightIcon aria-hidden="true" data-icon="inline-end" />
                        </Link>
                      </Button>
                    ) : null}
                  </div>
                </div>
                <ClarityLadderList ladder={displayedProject.ladder} compact />
                <div className="w-full pt-1">
                  <ProjectStackIcons stack={displayedProject.stack} />
                </div>
              </CardContent>
            </Card>
          ) : null}
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}
