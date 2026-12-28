"use client";

import { createContext, useContext, useId, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRightIcon,
  BotIcon,
  CalendarDaysIcon,
  CarFrontIcon,
  CheckIcon,
  ChevronDownIcon,
  Code2Icon,
  CopyIcon,
  SearchCodeIcon,
  TerminalIcon,
  WandSparklesIcon,
  WebhookIcon,
} from "lucide-react";

import { ClarityLadderList } from "@/components/clarity-ladder";
import { DifflyIcon } from "@/components/diffly-icon";
import { MetricText } from "@/components/metric-text";
import { ProjectStackIcons } from "@/components/project-stack-icons";
import { ProjectVideoStage } from "@/components/project-video-stage";
import type { Project } from "@/lib/site-data";

type ProjectShowcaseContextValue = {
  open: boolean;
  setOpen: (updater: boolean | ((prev: boolean) => boolean)) => void;
  notesId: string;
};

const ProjectShowcaseContext = createContext<ProjectShowcaseContextValue | null>(null);

function useProjectShowcase() {
  const ctx = useContext(ProjectShowcaseContext);
  if (!ctx) {
    throw new Error("ProjectShowcase subcomponents must be used within ProjectShowcaseRoot");
  }
  return ctx;
}

const fallbackIcons = [Code2Icon, CalendarDaysIcon, WandSparklesIcon, BotIcon];

function getProjectIcon(title: string, index: number) {
  const normalized = title.toLowerCase();
  if (normalized.includes("diffly")) return DifflyIcon;
  if (normalized.includes("webhook")) return WebhookIcon;
  if (normalized.includes("rag")) return SearchCodeIcon;
  if (normalized.includes("parked")) return CarFrontIcon;
  if (normalized.includes("agent")) return BotIcon;
  if (normalized.includes("weeto")) return CalendarDaysIcon;
  if (normalized.includes("shenora")) return WandSparklesIcon;
  return fallbackIcons[index % fallbackIcons.length] ?? Code2Icon;
}

export function ProjectShowcaseRoot({
  variant = "compact",
  defaultOpen = false,
  children,
}: {
  variant?: "flagship" | "compact";
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const notesId = useId();

  return (
    <ProjectShowcaseContext.Provider value={{ open, setOpen, notesId }}>
      <article
        data-slot="project-showcase"
        data-variant={variant}
        data-state={open ? "open" : "closed"}
        className="portfolio-showcase-card"
      >
        {children}
      </article>
    </ProjectShowcaseContext.Provider>
  );
}

export function ProjectShowcaseStage({ children }: { children: React.ReactNode }) {
  return (
    <div data-slot="project-showcase-stage" className="portfolio-showcase-stage">
      {children}
    </div>
  );
}

export function ProjectShowcaseBody({ children }: { children: React.ReactNode }) {
  return (
    <div data-slot="project-showcase-body" className="portfolio-showcase-body">
      {children}
    </div>
  );
}

export function ProjectShowcaseInstall({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  };

  return (
    <div data-slot="project-showcase-install" className="portfolio-showcase-install">
      <TerminalIcon aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" strokeWidth={1.75} />
      <code className="portfolio-showcase-install-code">{command}</code>
      <button
        type="button"
        className="portfolio-showcase-install-copy"
        onClick={handleCopy}
        aria-label={copied ? "Copied install command" : `Copy ${command}`}
      >
        {copied ? (
          <>
            <CheckIcon aria-hidden="true" className="size-3.5 text-[var(--brand-accent)]" strokeWidth={2} />
            <span>Copied</span>
          </>
        ) : (
          <>
            <CopyIcon aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
            <span>Copy</span>
          </>
        )}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Install command copied to clipboard" : ""}
      </span>
    </div>
  );
}

export function ProjectShowcaseNotesTrigger({ label = "Engineering notes" }: { label?: string }) {
  const { open, setOpen, notesId } = useProjectShowcase();

  return (
    <button
      type="button"
      data-slot="project-showcase-notes-trigger"
      data-state={open ? "open" : "closed"}
      className="portfolio-showcase-notes-trigger"
      aria-expanded={open}
      aria-controls={notesId}
      onClick={() => setOpen((value) => !value)}
    >
      <span>{label}</span>
      <ChevronDownIcon
        aria-hidden="true"
        className="portfolio-showcase-notes-chevron size-3.5"
        strokeWidth={1.8}
      />
    </button>
  );
}

export function ProjectShowcaseNotesContent({ children }: { children: React.ReactNode }) {
  const { open, notesId } = useProjectShowcase();

  return (
    <div
      id={notesId}
      data-slot="project-showcase-notes"
      data-state={open ? "open" : "closed"}
      className="portfolio-showcase-notes"
      aria-hidden={!open}
      inert={!open}
    >
      <div className="portfolio-showcase-notes-inner">
        <div className="portfolio-showcase-notes-panel">{children}</div>
      </div>
    </div>
  );
}

export function FeaturedProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const Icon = getProjectIcon(project.title, index);
  const isFlagship = Boolean(project.demo);
  const primaryLabel = project.installCommand ? "Read docs" : "Live site";

  return (
    <ProjectShowcaseRoot variant={isFlagship ? "flagship" : "compact"}>
      <ProjectShowcaseBody>
        <div className="portfolio-showcase-header">
          <div className="portfolio-showcase-title-group">
            <span className="portfolio-showcase-icon" aria-hidden="true">
              <Icon className="size-[17px]" strokeWidth={1.7} />
            </span>
            <h3 className="portfolio-showcase-title">{project.title}</h3>
          </div>
          {project.proof ? (
            <span className="portfolio-showcase-proof">{project.proof}</span>
          ) : null}
        </div>

        <p className="portfolio-showcase-tagline">{project.tagline}</p>

        {project.installCommand ? (
          <ProjectShowcaseInstall command={project.installCommand} />
        ) : null}

        {!project.demo ? (
          <div className="portfolio-showcase-actions">
            <div className="portfolio-showcase-links">
              {project.liveUrl ? (
                <Link
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="portfolio-showcase-primary"
                >
                  {primaryLabel}
                  <ArrowUpRightIcon aria-hidden="true" className="size-3.5" strokeWidth={1.85} />
                </Link>
              ) : null}
              <Link
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-project-source"
              >
                View source
                <ArrowUpRightIcon aria-hidden="true" className="size-3.5" />
              </Link>
            </div>
            <ProjectShowcaseNotesTrigger />
          </div>
        ) : null}
      </ProjectShowcaseBody>

      {project.demo ? (
        <>
          <ProjectShowcaseStage>
            <ProjectVideoStage demo={project.demo} />
          </ProjectShowcaseStage>
          <div className="portfolio-showcase-footer">
            <div className="portfolio-showcase-actions portfolio-showcase-actions--flush">
              <div className="portfolio-showcase-links">
                {project.liveUrl ? (
                  <Link
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="portfolio-showcase-primary"
                  >
                    {primaryLabel}
                    <ArrowUpRightIcon aria-hidden="true" className="size-3.5" strokeWidth={1.85} />
                  </Link>
                ) : null}
                <Link
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="portfolio-project-source"
                >
                  View source
                  <ArrowUpRightIcon aria-hidden="true" className="size-3.5" />
                </Link>
              </div>
              <ProjectShowcaseNotesTrigger />
            </div>
          </div>
        </>
      ) : null}

      <ProjectShowcaseNotesContent>
        <div className="portfolio-project-meta">
          <p className="portfolio-project-role">
            <MetricText>{project.role}</MetricText>
          </p>
          <ProjectStackIcons stack={project.stack} />
        </div>
        <ClarityLadderList ladder={project.ladder} />
      </ProjectShowcaseNotesContent>
    </ProjectShowcaseRoot>
  );
}
