"use client";

import { useId, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRightIcon,
  BotIcon,
  CalendarDaysIcon,
  CarFrontIcon,
  ChevronDownIcon,
  Code2Icon,
  SearchCodeIcon,
  StarIcon,
  WandSparklesIcon,
  WebhookIcon,
} from "lucide-react";

import { ClarityLadderList } from "@/components/clarity-ladder";
import { DifflyIcon } from "@/components/diffly-icon";
import { MetricText } from "@/components/metric-text";
import { ProjectStackIcons } from "@/components/project-stack-icons";
import type { Project } from "@/lib/site-data";

const projectIcons = [Code2Icon, CalendarDaysIcon, WandSparklesIcon, BotIcon];

export function AnimatedProject({
  project,
  index,
  stars,
  defaultOpen = false,
}: {
  project: Project;
  index: number;
  stars: number | null;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const contentId = useId();
  const getProjectIcon = (title: string, i: number) => {
    const t = title.toLowerCase();
    if (t.includes("diffly")) return DifflyIcon;
    if (t.includes("webhook")) return WebhookIcon;
    if (t.includes("rag")) return SearchCodeIcon;
    if (t.includes("parked")) return CarFrontIcon;
    if (t.includes("agent")) return BotIcon;
    if (t.includes("weeto")) return CalendarDaysIcon;
    if (t.includes("shenora")) return WandSparklesIcon;
    return projectIcons[i % projectIcons.length] ?? Code2Icon;
  };
  const Icon = getProjectIcon(project.title, index);

  return (
    <article className={`portfolio-project ${open ? "is-open" : ""}`}>
      <h3 aria-label={project.title}>
        <button
          type="button"
          className="portfolio-project-summary"
          aria-expanded={open}
          aria-controls={contentId}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="portfolio-project-icon"><Icon aria-hidden="true" className="size-[17px]" strokeWidth={1.7} /></span>
          <span className="min-w-0 flex-1">
            <span className="portfolio-project-title block font-sans text-type-body font-medium tracking-[-0.01em] leading-[1.35] text-foreground">{project.title}</span>
            <span className="mt-0.5 block text-type-ui leading-[1.5] text-muted-foreground">{project.tagline}</span>
          </span>
          {stars !== null && stars > 0 ? (
            <span className="portfolio-project-stars" aria-label={`${stars} GitHub stars`}><StarIcon aria-hidden="true" className="size-3.5" />{stars}</span>
          ) : null}
          <ChevronDownIcon aria-hidden="true" className="portfolio-project-chevron size-4" strokeWidth={1.7} />
        </button>
      </h3>
      <div id={contentId} className="portfolio-project-content" aria-hidden={!open} inert={!open}>
        <div className="portfolio-project-content-inner">
          <div className="portfolio-project-details">
            <div className="portfolio-project-meta">
              <p className="portfolio-project-role"><MetricText>{project.role}</MetricText></p>
              <ProjectStackIcons stack={project.stack} />
            </div>
            <ClarityLadderList ladder={project.ladder} />
            <div className="portfolio-project-actions">
              <Link href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="portfolio-project-source">
                View source <ArrowUpRightIcon aria-hidden="true" className="size-3.5" />
              </Link>
              {project.liveUrl && (
                <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="portfolio-project-source">
                  {project.liveUrl.includes("sibapp") ? "View on SibApp" : "Live site"} <ArrowUpRightIcon aria-hidden="true" className="size-3.5" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
