import { MetricText } from "@/components/metric-text";
import type { ClarityLadder } from "@/lib/site-data";

const ladderRows: ReadonlyArray<{
  key: keyof ClarityLadder;
  label: string;
}> = [
  { key: "problem", label: "Problem" },
  { key: "decision", label: "Decision" },
  { key: "result", label: "Result" },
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
      {ladderRows.map(({ key, label }) => (
        <div key={key} className="portfolio-clarity-row">
          <dt className="portfolio-clarity-label">{label}</dt>
          <dd className="portfolio-clarity-value">
            <MetricText>{ladder[key]}</MetricText>
          </dd>
        </div>
      ))}
    </dl>
  );
}
