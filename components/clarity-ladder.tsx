import { CheckIcon, CircleAlertIcon, SlidersHorizontalIcon } from "lucide-react";

import { MetricText } from "@/components/metric-text";
import type { ClarityLadder } from "@/lib/site-data";

const ladderRows: ReadonlyArray<{
  key: keyof ClarityLadder;
  label: string;
  Icon: typeof CircleAlertIcon;
  tone?: "accent";
}> = [
  { key: "problem", label: "Problem", Icon: CircleAlertIcon },
  { key: "decision", label: "Decision", Icon: SlidersHorizontalIcon },
  { key: "result", label: "Result", Icon: CheckIcon, tone: "accent" },
];

export function ClarityLadderList({
  ladder,
  compact = false,
}: {
  ladder: ClarityLadder;
  compact?: boolean;
}) {
  return (
    <dl className={`portfolio-clarity-ladder ${compact ? "is-compact" : ""}`}>
      {ladderRows.map(({ key, label, Icon, tone }) => (
        <div key={key} className="portfolio-clarity-row">
          <dt className={`portfolio-clarity-icon ${tone === "accent" ? "is-accent" : ""}`} title={label}>
            <Icon aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
            <span className="sr-only">{label}</span>
          </dt>
          <dd className="portfolio-clarity-value">
            <MetricText>{ladder[key]}</MetricText>
          </dd>
        </div>
      ))}
    </dl>
  );
}
