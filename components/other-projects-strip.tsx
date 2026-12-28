"use client";

import { Fragment, useId, useState } from "react";
import Link from "next/link";
import { ArrowUpRightIcon, StarIcon } from "lucide-react";

import { ClarityLadderList } from "@/components/clarity-ladder";
import { ProjectStackIcons } from "@/components/project-stack-icons";
import type { Project } from "@/lib/site-data";

export function OtherProjectsStrip({
  projects,
  endpointStars = null,
}: {
  projects: Project[];
  endpointStars?: number | null;
}) {
  const [selectedTitle, setSelectedTitle] = useState<string | null>(null);
  const drawerId = useId();

  if (projects.length === 0) return null;

  const activeProject = projects.find((project) => project.title === selectedTitle) ?? null;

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
                <button
                  type="button"
                  className={`portfolio-other-project-trigger ${isSelected ? "is-active" : ""}`}
                  aria-expanded={isSelected}
                  aria-controls={drawerId}
                  onClick={() =>
                    setSelectedTitle((current) => (current === project.title ? null : project.title))
                  }
                >
                  <span>{project.title}</span>
                  {project.showGitHubStars && endpointStars ? (
                    <span className="portfolio-other-project-stars" aria-label={`${endpointStars} GitHub stars`}>
                      <StarIcon aria-hidden="true" className="size-3 shrink-0" />
                      <span>{endpointStars}</span>
                    </span>
                  ) : null}
                </button>
              </Fragment>
            );
          })}
        </div>
      </div>

      {activeProject ? (
        <div id={drawerId} className="portfolio-other-project-drawer">
          <div className="flex w-full flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <p className="text-type-ui leading-[1.5] text-muted-foreground">
              <strong className="font-medium text-foreground">{activeProject.title}.</strong>{" "}
              {activeProject.tagline}
            </p>
            <div className="portfolio-other-project-links">
              <Link
                href={activeProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-project-source"
              >
                Source <ArrowUpRightIcon aria-hidden="true" className="size-3.5" />
              </Link>
              {activeProject.liveUrl ? (
                <Link
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="portfolio-project-source"
                >
                  {activeProject.liveUrl.includes("sibapp") ? "SibApp" : "Live"}{" "}
                  <ArrowUpRightIcon aria-hidden="true" className="size-3.5" />
                </Link>
              ) : null}
            </div>
          </div>
          <ClarityLadderList ladder={activeProject.ladder} compact />
          <div className="w-full pt-1">
            <ProjectStackIcons stack={activeProject.stack} />
          </div>
        </div>
      ) : null}
    </div>
  );
}
