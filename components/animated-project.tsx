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
  GitPullRequestIcon,
  SearchCodeIcon,
  StarIcon,
  WandSparklesIcon,
  WebhookIcon,
} from "lucide-react";

import { MetricText } from "@/components/metric-text";
import type { Project } from "@/lib/site-data";

const projectIcons = [Code2Icon, CalendarDaysIcon, WandSparklesIcon, BotIcon];
const COLLAPSED_STACK_COUNT = 5;

function getProjectIcon(title: string, i: number) {
  const t = title.toLowerCase();
  if (t.includes("diffly")) return GitPullRequestIcon;
  if (t.includes("webhook")) return WebhookIcon;
  if (t.includes("rag")) return SearchCodeIcon;
  if (t.includes("parked")) return CarFrontIcon;
  if (t.includes("agent")) return BotIcon;
  if (t.includes("weeto")) return CalendarDaysIcon;
  if (t.includes("shenora")) return WandSparklesIcon;
  return projectIcons[i % projectIcons.length] ?? Code2Icon;
}

export function AnimatedProject({
  project,
  index,
  stars,
}: {
  project: Project;
  index: number;
  stars: number | null;
}) {
  const [open, setOpen] = useState(false);
  const contentId = useId();
  const Icon = getProjectIcon(project.title, index);
  const visibleStack = open ? project.stack : project.stack.slice(0, COLLAPSED_STACK_COUNT);
  const hiddenStackCount = project.stack.length - visibleStack.length;

  return (
    <article className="pixel-panel pixel-panel-interactive flex flex-col justify-between">
      <div>
        <div className="pixel-dither flex items-start justify-between gap-3 border-b-2 border-border bg-surface-raised/60 p-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center border-2 border-border-strong bg-surface text-foreground">
              <Icon aria-hidden="true" className="size-4" strokeWidth={1.8} />
            </span>
            <h3 className="font-pixel truncate text-base leading-tight text-foreground sm:text-lg">
              {project.title}
            </h3>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {stars !== null && stars > 0 ? (
              <span
                className="inline-flex items-center gap-1 border border-border bg-surface px-1.5 py-0.5 font-mono text-xs font-medium text-foreground"
                aria-label={`${stars} GitHub stars`}
              >
                <StarIcon aria-hidden="true" className="size-3 text-signal" />
                {stars}
              </span>
            ) : null}
            <span className="border border-border bg-surface px-1.5 py-0.5 font-mono text-xs tabular-nums text-muted-foreground">
              {project.year}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-4 p-4 sm:p-5">
          <p className="text-sm leading-relaxed text-muted-foreground">{project.tagline}</p>

          <div className="flex flex-wrap gap-1.5" aria-label="Technology stack">
            {visibleStack.map((tech) => (
              <span key={tech} className="pixel-chip font-mono text-[11px]">
                {tech}
              </span>
            ))}
            {hiddenStackCount > 0 ? (
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="pixel-chip font-pixel text-[10px] text-muted-foreground hover:border-border-strong hover:text-foreground"
              >
                +{hiddenStackCount}
              </button>
            ) : null}
          </div>

          <div
            id={contentId}
            className={`grid transition-[grid-template-rows,opacity] duration-150 ${
              open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            }`}
            aria-hidden={!open}
            inert={!open}
          >
            <div className="overflow-hidden">
              <div className="border-t-2 border-dashed border-border pt-4">
                <p className="font-mono text-xs text-muted-foreground">
                  <MetricText>{project.role}</MetricText>
                </p>
                <ul className="mt-3 space-y-2 text-[13px] leading-[1.6] text-muted-foreground">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 size-1.5 shrink-0 bg-foreground"
                        aria-hidden="true"
                      />
                      <span>
                        <MetricText>{highlight}</MetricText>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-dashed border-border px-4 py-3 sm:px-5">
        <button
          type="button"
          className="inline-flex items-center gap-1.5 font-pixel text-xs uppercase tracking-[0.05em] text-foreground transition-colors hover:text-signal"
          aria-expanded={open}
          aria-controls={contentId}
          onClick={() => setOpen((value) => !value)}
        >
          <span>{open ? "Hide details" : "Details"}</span>
          <ChevronDownIcon
            aria-hidden="true"
            className={`size-3.5 transition-transform duration-150 ${open ? "rotate-180" : ""}`}
            strokeWidth={2}
          />
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pixel-btn pixel-btn-secondary h-7 px-2.5 text-[11px]"
          >
            View source
            <ArrowUpRightIcon aria-hidden="true" className="size-3" />
          </Link>
          {project.liveUrl ? (
            <Link
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-btn pixel-btn-primary h-7 px-2.5 text-[11px]"
            >
              {project.liveUrl.includes("sibapp") ? "SibApp" : "Live site"}
              <ArrowUpRightIcon aria-hidden="true" className="size-3" />
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}
