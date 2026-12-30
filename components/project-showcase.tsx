"use client";

import { useState } from "react";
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
import { MelkbotIcon } from "@/components/melkbot-icon";
import { MetricText } from "@/components/metric-text";
import { ProjectGalleryStage } from "@/components/project-gallery-stage";
import { ProjectStackIcons } from "@/components/project-stack-icons";
import { ProjectVideoStage } from "@/components/project-video-stage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import type { Project } from "@/lib/site-data";

const fallbackIcons = [Code2Icon, CalendarDaysIcon, WandSparklesIcon, BotIcon];

function getProjectIcon(title: string, index: number) {
  const normalized = title.toLowerCase();
  if (normalized.includes("melkbot")) return MelkbotIcon;
  if (normalized.includes("diffly")) return DifflyIcon;
  if (normalized.includes("webhook")) return WebhookIcon;
  if (normalized.includes("rag")) return SearchCodeIcon;
  if (normalized.includes("parked")) return CarFrontIcon;
  if (normalized.includes("agent")) return BotIcon;
  if (normalized.includes("weeto")) return CalendarDaysIcon;
  if (normalized.includes("shenora")) return WandSparklesIcon;
  return fallbackIcons[index % fallbackIcons.length] ?? Code2Icon;
}

function ProjectShowcaseInstall({ command }: { command: string }) {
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
      <TerminalIcon
        aria-hidden="true"
        className="size-3.5 shrink-0 text-muted-foreground"
        strokeWidth={1.75}
      />
      <code className="portfolio-showcase-install-code">{command}</code>
      <Button
        type="button"
        variant="outline"
        size="xs"
        className="rounded-md"
        onClick={handleCopy}
        aria-label={copied ? "Copied install command" : `Copy ${command}`}
      >
        {copied ? (
          <>
            <CheckIcon
              aria-hidden="true"
              data-icon="inline-start"
              className="text-[var(--brand-accent)]"
            />
            <span>Copied</span>
          </>
        ) : (
          <>
            <CopyIcon aria-hidden="true" data-icon="inline-start" />
            <span>Copy</span>
          </>
        )}
      </Button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Install command copied to clipboard" : ""}
      </span>
    </div>
  );
}

function ProjectShowcaseActions({
  project,
  primaryLabel,
}: {
  project: Project;
  primaryLabel: string;
}) {
  return (
    <div className="flex w-full flex-wrap items-center justify-between gap-2.5">
      <div className="flex flex-wrap items-center gap-2">
        {project.liveUrl ? (
          <Button size="sm" asChild>
            <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              {primaryLabel}
              <ArrowUpRightIcon aria-hidden="true" data-icon="inline-end" />
            </Link>
          </Button>
        ) : null}
        {project.repoUrl ? (
          <Button variant="ghost" size="sm" asChild>
            <Link href={project.repoUrl} target="_blank" rel="noopener noreferrer">
              View source
              <ArrowUpRightIcon aria-hidden="true" data-icon="inline-end" />
            </Link>
          </Button>
        ) : null}
      </div>
      <CollapsibleTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="portfolio-showcase-notes-trigger text-muted-foreground hover:text-foreground aria-expanded:bg-[var(--brand-accent-soft)] aria-expanded:text-[var(--brand-accent)] hover:aria-expanded:bg-[var(--brand-accent-soft)] hover:aria-expanded:text-[var(--brand-accent)]"
        >
          <span>Engineering notes</span>
          <ChevronDownIcon
            aria-hidden="true"
            data-icon="inline-end"
            className="portfolio-showcase-notes-chevron"
          />
        </Button>
      </CollapsibleTrigger>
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
  const isFlagship = Boolean(project.stage);
  const primaryLabel = project.liveLabel ?? "Live site";

  return (
    <Collapsible asChild>
      <Card
        data-variant={isFlagship ? "flagship" : "compact"}
        className="portfolio-showcase-card gap-0 py-0"
      >
        <CardHeader className="gap-2 px-5 py-4.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="portfolio-showcase-icon" aria-hidden="true">
              <Icon className="size-[17px]" strokeWidth={1.7} />
            </span>
            <CardTitle className="font-sans text-type-heading font-semibold tracking-[-0.015em] leading-[1.3]">
              <h3>{project.title}</h3>
            </CardTitle>
          </div>
          {project.proof ? (
            <CardAction>
              <Badge
                variant="outline"
                className="font-mono text-type-caption font-normal tabular-nums text-muted-foreground"
              >
                {project.proof}
              </Badge>
            </CardAction>
          ) : null}
          <CardDescription className="max-w-[60ch] text-type-ui leading-[1.55]">
            {project.tagline}
          </CardDescription>
        </CardHeader>

        {project.installCommand ? (
          <CardContent className="px-5 pb-3 pt-0">
            <ProjectShowcaseInstall command={project.installCommand} />
          </CardContent>
        ) : null}

        {project.stage ? (
          <CardContent className="portfolio-showcase-stage px-0">
            {project.stage.kind === "video" ? (
              <ProjectVideoStage demo={project.stage.demo} />
            ) : (
              <ProjectGalleryStage
                screenshots={project.stage.screenshots}
                label={project.stage.label}
              />
            )}
          </CardContent>
        ) : null}

        <CardFooter className="px-5 py-3">
          <ProjectShowcaseActions project={project} primaryLabel={primaryLabel} />
        </CardFooter>

        <CollapsibleContent className="portfolio-showcase-notes-panel">
          <div className="portfolio-project-meta">
            <p className="portfolio-project-role">
              <MetricText>{project.role}</MetricText>
            </p>
            <ProjectStackIcons stack={project.stack} />
          </div>
          <ClarityLadderList ladder={project.ladder} />
        </CollapsibleContent>
      </Card>
    </Collapsible>
  );
}
