"use client";

import { useState, type ReactNode } from "react";

import type { LawId } from "@/lib/laws-of-ux-data";

function ProximityVisual() {
  return (
    <div className="flex items-center gap-7">
      <div className="flex flex-col items-center gap-2">
        <div className="grid grid-cols-2 gap-1.5">
          <span className="h-3 w-3 bg-[var(--foreground)]" />
          <span className="h-3 w-3 bg-[var(--foreground)]" />
          <span className="h-3 w-3 bg-[var(--foreground)]" />
          <span className="h-3 w-3 bg-[var(--foreground)]" />
        </div>
        <span className="font-mono text-[9px] text-[var(--muted-foreground)]">Group A</span>
      </div>
      <div className="h-10 border-l border-dashed border-[var(--border)]" />
      <div className="flex flex-col items-center gap-2">
        <div className="grid grid-cols-2 gap-1.5">
          <span className="h-3 w-3 bg-[var(--ring)]" />
          <span className="h-3 w-3 bg-[var(--ring)]" />
          <span className="h-3 w-3 bg-[var(--ring)]" />
          <span className="h-3 w-3 bg-[var(--ring)]" />
        </div>
        <span className="font-mono text-[9px] text-[var(--muted-foreground)]">Group B</span>
      </div>
    </div>
  );
}

function SimilarityVisual() {
  const cells = [
    true, false, true, false,
    false, true, false, true,
    true, false, true, false,
  ];
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="grid grid-cols-4 gap-2.5">
        {cells.map((isCircle, idx) =>
          isCircle ? (
            <span
              key={idx}
              className="h-3.5 w-3.5 rounded-full bg-[var(--ring)]"
            />
          ) : (
            <span
              key={idx}
              className="h-3.5 w-3.5 border border-[var(--border-strong)] bg-[var(--muted)]"
            />
          )
        )}
      </div>
      <span className="font-mono text-[9px] text-[var(--muted-foreground)]">
        shared shape = shared role
      </span>
    </div>
  );
}

function CommonRegionVisual() {
  return (
    <div className="flex items-center gap-3">
      {[0, 1].map((box) => (
        <div
          key={box}
          className="flex flex-col items-center gap-2 rounded-[var(--radius-control)] border border-[var(--border)] bg-[var(--card)] px-3.5 py-2.5 shadow-[var(--shadow-control)]"
        >
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 bg-[var(--foreground)]" />
            <span className="h-2.5 w-2.5 bg-[var(--foreground)]" />
            <span className="h-2.5 w-2.5 bg-[var(--foreground)]" />
          </div>
          <span className="font-mono text-[9px] text-[var(--muted-foreground)]">
            {box === 0 ? "Region 1" : "Region 2"}
          </span>
        </div>
      ))}
    </div>
  );
}

function UniformConnectednessVisual() {
  return (
    <svg
      viewBox="0 0 210 74"
      className="h-[74px] w-[210px]"
      shapeRendering="crispEdges"
    >
      <line
        x1="28"
        y1="22"
        x2="86"
        y2="22"
        stroke="var(--ring)"
        strokeWidth="2"
      />
      <rect x="20" y="14" width="16" height="16" fill="var(--card)" stroke="var(--ring)" strokeWidth="2" />
      <rect x="78" y="14" width="16" height="16" fill="var(--card)" stroke="var(--ring)" strokeWidth="2" />

      <rect x="134" y="14" width="16" height="16" fill="var(--muted)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <rect x="174" y="14" width="16" height="16" fill="var(--muted)" stroke="var(--border-strong)" strokeWidth="1.5" />

      <line
        x1="142"
        y1="54"
        x2="182"
        y2="54"
        stroke="var(--ring)"
        strokeWidth="2"
      />
      <rect x="20" y="46" width="16" height="16" fill="var(--muted)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <rect x="78" y="46" width="16" height="16" fill="var(--muted)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <rect x="134" y="46" width="16" height="16" fill="var(--card)" stroke="var(--ring)" strokeWidth="2" />
      <rect x="174" y="46" width="16" height="16" fill="var(--card)" stroke="var(--ring)" strokeWidth="2" />
    </svg>
  );
}

function PragnanzVisual() {
  return (
    <svg viewBox="0 0 210 80" className="h-[80px] w-[210px]">
      <rect
        x="18"
        y="16"
        width="38"
        height="38"
        fill="none"
        stroke="var(--foreground)"
        strokeWidth="2"
      />
      <circle
        cx="56"
        cy="42"
        r="20"
        fill="none"
        stroke="var(--ring)"
        strokeWidth="2"
      />
      <path
        d="M92 38 H114 M109 33 L114 38 L109 43"
        fill="none"
        stroke="var(--muted-foreground)"
        strokeWidth="1.5"
      />
      <rect
        x="128"
        y="22"
        width="28"
        height="28"
        fill="none"
        stroke="var(--foreground)"
        strokeWidth="2"
      />
      <circle
        cx="178"
        cy="36"
        r="14"
        fill="none"
        stroke="var(--ring)"
        strokeWidth="2"
      />
      <text
        x="48"
        y="74"
        textAnchor="middle"
        fill="var(--muted-foreground)"
        fontSize="9"
        fontFamily="var(--font-geist-mono), monospace"
      >
        overlap
      </text>
      <text
        x="160"
        y="74"
        textAnchor="middle"
        fill="var(--muted-foreground)"
        fontSize="9"
        fontFamily="var(--font-geist-mono), monospace"
      >
        2 simple shapes
      </text>
    </svg>
  );
}

function VonRestorffVisual() {
  return (
    <div className="grid grid-cols-3 gap-2.5">
      {[0, 1, 2, 3, 4, 5].map((i) =>
        i === 4 ? (
          <span
            key={i}
            className="h-6 w-6 rounded-full bg-[var(--ring)] shadow-[var(--shadow-control)]"
          />
        ) : (
          <span
            key={i}
            className="h-6 w-6 border border-[var(--border-strong)] bg-[var(--muted)]"
          />
        )
      )}
    </div>
  );
}

function SelectiveAttentionVisual() {
  return (
    <div className="w-[196px] border border-[var(--border)] bg-[var(--card)] p-2.5">
      <div className="mb-2 flex items-center justify-between opacity-30">
        <span className="h-2 w-12 bg-[var(--muted-foreground)]" />
        <span className="h-2 w-8 bg-[var(--muted-foreground)]" />
      </div>
      <div className="mb-2.5 space-y-1.5 opacity-30">
        <div className="h-1.5 w-full bg-[var(--muted-foreground)]" />
        <div className="h-1.5 w-4/5 bg-[var(--muted-foreground)]" />
      </div>
      <div className="flex items-center justify-between border border-[var(--ring)] bg-[var(--background)] px-2 py-1 shadow-[2px_2px_0_var(--ring)]">
        <span className="font-mono text-[10px] font-medium text-[var(--foreground)]">
          Export PDF
        </span>
        <span className="h-2 w-2 bg-[var(--ring)]" />
      </div>
    </div>
  );
}

function AestheticUsabilityVisual() {
  return (
    <div className="flex items-stretch gap-3">
      <div className="w-[92px] border border-dashed border-[var(--border-strong)] bg-[var(--muted)] p-2">
        <div className="mb-1.5 h-2 w-10 translate-x-2 bg-[var(--muted-foreground)] opacity-60" />
        <div className="mb-2 h-1.5 w-14 -translate-x-0.5 bg-[var(--muted-foreground)] opacity-45" />
        <div className="ml-auto h-3 w-8 border border-[var(--border-strong)] bg-[var(--card)]" />
        <div className="mt-2 font-mono text-[9px] text-[var(--muted-foreground)]">Messy</div>
      </div>
      <div className="w-[92px] rounded-[var(--radius-control)] border border-[var(--border)] bg-[var(--card)] p-2.5 shadow-[var(--shadow-control)]">
        <div className="mb-1.5 flex items-center justify-between">
          <span className="h-2 w-10 bg-[var(--foreground)]" />
          <span className="h-2 w-2 bg-[var(--ring)]" />
        </div>
        <div className="mb-2.5 h-1.5 w-full bg-[var(--border-strong)] opacity-50" />
        <div className="h-3 w-10 bg-[var(--primary)]" />
        <div className="mt-1.5 font-mono text-[9px] text-[var(--foreground)]">Clear</div>
      </div>
    </div>
  );
}

function HicksVisual() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex flex-col items-center gap-1.5">
        <div className="grid grid-cols-3 gap-1">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <span
              key={n}
              className="flex h-5 w-6 items-center justify-center border border-[var(--border)] bg-[var(--muted)] font-mono text-[9px] text-[var(--muted-foreground)]"
            >
              {n}
            </span>
          ))}
        </div>
        <span className="font-mono text-[9px] text-[var(--muted-foreground)]">6 choices</span>
      </div>
      <span className="font-mono text-[10px] text-[var(--muted-foreground)]">vs</span>
      <div className="flex flex-col items-center gap-1.5">
        <div className="flex h-11 items-center justify-center border border-[var(--ring)] bg-[var(--card)] px-3 font-mono text-[10px] font-medium text-[var(--foreground)] shadow-[2px_2px_0_var(--ring)]">
          Continue
        </div>
        <span className="font-mono text-[9px] text-[var(--foreground)]">1 action</span>
      </div>
    </div>
  );
}

function ChoiceOverloadVisual() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex flex-col items-center gap-1.5">
        <div className="grid grid-cols-3 gap-1">
          {Array.from({ length: 9 }).map((_, idx) => (
            <span
              key={idx}
              className="h-3.5 w-6 border border-[var(--border)] bg-[var(--muted)]"
            />
          ))}
        </div>
        <span className="font-mono text-[9px] text-[var(--muted-foreground)]">9 equal plans</span>
      </div>
      <div className="h-10 border-l border-dashed border-[var(--border)]" />
      <div className="flex flex-col items-center gap-1.5">
        <div className="flex gap-1.5">
          <div className="h-11 w-9 border border-[var(--border)] bg-[var(--card)] p-1">
            <div className="h-1.5 w-5 bg-[var(--muted-foreground)] opacity-50" />
          </div>
          <div className="h-11 w-10 border border-[var(--ring)] bg-[var(--card)] p-1 shadow-[2px_2px_0_var(--ring)]">
            <div className="mb-1 h-1.5 w-6 bg-[var(--ring)]" />
            <div className="h-1 w-5 bg-[var(--foreground)]" />
          </div>
        </div>
        <span className="font-mono text-[9px] text-[var(--foreground)]">2 clear picks</span>
      </div>
    </div>
  );
}

function FittsVisual() {
  return (
    <div className="flex items-end gap-5">
      <div className="flex flex-col items-center gap-2">
        <div className="h-4 w-4 border border-[var(--border-strong)] bg-[var(--muted)] transition-colors hover:border-[var(--ring)]" />
        <span className="font-mono text-[9px] text-[var(--muted-foreground)]">16px</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <div className="flex h-10 w-24 items-center justify-center rounded-[var(--radius-control)] border border-[var(--primary)] bg-[var(--primary)] font-mono text-[11px] font-medium text-[var(--primary-foreground)] shadow-[var(--shadow-control)] transition-transform hover:-translate-x-px hover:-translate-y-px">
          Play
        </div>
        <span className="font-mono text-[9px] text-[var(--foreground)]">96 x 40px</span>
      </div>
    </div>
  );
}

function DohertyThresholdVisual() {
  return (
    <div className="w-[196px] border border-[var(--border)] bg-[var(--card)] p-2.5">
      <div className="mb-2 flex items-center justify-between">
        <span className="border border-[var(--ring)] bg-[var(--background)] px-1.5 py-0.5 font-mono text-[9px] font-medium text-[var(--ring)]">
          &lt; 400ms
        </span>
        <span className="font-mono text-[9px] text-[var(--muted-foreground)]">instant</span>
      </div>
      <div className="mb-2 grid grid-cols-3 gap-1">
        <span className="h-2 bg-[var(--ring)]" />
        <span className="h-2 bg-[var(--ring)]" />
        <span className="h-2 bg-[var(--foreground)]" />
      </div>
      <div className="space-y-1">
        <div className="h-1.5 w-3/4 bg-[var(--muted)]" />
        <div className="h-1.5 w-1/2 bg-[var(--muted)]" />
      </div>
    </div>
  );
}

function JakobsVisual() {
  return (
    <div className="w-[210px] border border-[var(--border-strong)] bg-[var(--card)]">
      <div className="flex items-center justify-between border-b border-[var(--border)] px-2.5 py-2">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 bg-[var(--foreground)]" />
          <div className="flex gap-1.5">
            <span className="h-1.5 w-5 bg-[var(--muted-foreground)] opacity-60" />
            <span className="h-1.5 w-5 bg-[var(--muted-foreground)] opacity-60" />
            <span className="h-1.5 w-5 bg-[var(--muted-foreground)] opacity-60" />
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-8 border border-[var(--border)] bg-[var(--muted)]" />
          <span className="h-3 w-3 border border-[var(--ring)] bg-[var(--ring)]" />
        </div>
      </div>
      <div className="flex items-center justify-between px-2.5 py-2 font-mono text-[9px] text-[var(--muted-foreground)]">
        <span>logo</span>
        <span>links</span>
        <span className="text-[var(--foreground)]">search + cart</span>
      </div>
    </div>
  );
}

function MentalModelVisual() {
  const [on, setOn] = useState(true);
  return (
    <div
      role="presentation"
      onClick={() => setOn((prev) => !prev)}
      className="flex cursor-pointer select-none items-center gap-3.5"
    >
      <div className="flex flex-col items-center gap-1.5">
        <div className="flex h-10 w-10 flex-col items-center justify-center border border-[var(--border-strong)] bg-[var(--card)]">
          <span className="h-3.5 w-5 border border-[var(--border-strong)] bg-[var(--muted)]" />
          <span className="mt-0.5 h-1.5 w-5 bg-[var(--foreground)]" />
        </div>
        <span className="font-mono text-[9px] text-[var(--muted-foreground)]">wall switch</span>
      </div>
      <span className="font-mono text-[10px] text-[var(--muted-foreground)]">-&gt;</span>
      <div className="flex flex-col items-center gap-1.5">
        <div
          className="flex h-7 w-14 items-center border p-0.5 transition-colors"
          style={{
            borderColor: on ? "var(--ring)" : "var(--border-strong)",
            background: on ? "var(--ring)" : "var(--muted)",
            justifyContent: on ? "flex-end" : "flex-start",
          }}
        >
          <span className="h-5 w-5 rounded-[var(--radius-xs)] bg-[var(--card)] shadow-[var(--shadow-control)]" />
        </div>
        <span className="font-mono text-[9px] text-[var(--foreground)]">
          {on ? "ON (click)" : "OFF (click)"}
        </span>
      </div>
    </div>
  );
}

function ParadoxOfActiveUserVisual() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative border border-dashed border-[var(--border)] bg-[var(--muted)] px-2.5 py-2 opacity-55">
        <div className="font-mono text-[10px] text-[var(--muted-foreground)] line-through">
          Docs (40p)
        </div>
        <div className="mt-1 font-mono text-[9px] text-[var(--muted-foreground)]">skipped</div>
      </div>
      <div className="border border-[var(--ring)] bg-[var(--card)] px-3 py-2 shadow-[2px_2px_0_var(--ring)]">
        <div className="font-mono text-[10px] font-medium text-[var(--foreground)]">
          Try now -&gt;
        </div>
        <div className="mt-1 font-mono text-[9px] text-[var(--ring)]">learn by doing</div>
      </div>
    </div>
  );
}

const messyInputs = [" (555) 019-28 ", "555.019.28", "555 019-28"] as const;

function PostelsVisual() {
  const [index, setIndex] = useState(0);
  return (
    <div
      role="presentation"
      onClick={() => setIndex((prev) => (prev + 1) % messyInputs.length)}
      className="flex cursor-pointer select-none flex-col items-center gap-2"
    >
      <div className="flex items-center gap-2">
        <span className="border border-dashed border-[var(--border-strong)] bg-[var(--muted)] px-2 py-1 font-mono text-[10px] text-[var(--muted-foreground)]">
          {messyInputs[index]}
        </span>
        <span className="font-mono text-[10px] text-[var(--muted-foreground)]">-&gt;</span>
        <span className="border border-[var(--ring)] bg-[var(--card)] px-2 py-1 font-mono text-[10px] font-medium text-[var(--foreground)]">
          55501928
        </span>
      </div>
      <span className="font-mono text-[9px] text-[var(--muted-foreground)]">
        click to test messy formats
      </span>
    </div>
  );
}

function MillersVisual() {
  return (
    <div className="flex items-stretch gap-4">
      <div className="flex w-[84px] flex-col justify-between border border-[var(--border)] bg-[var(--card)] p-2">
        <div className="space-y-[2.5px]">
          {Array.from({ length: 12 }).map((_, idx) => (
            <div key={idx} className="h-[2.5px] w-full bg-[var(--muted-foreground)] opacity-40" />
          ))}
        </div>
        <span className="mt-1.5 font-mono text-[9px] text-[var(--muted-foreground)]">12 items</span>
      </div>
      <div className="flex w-[84px] flex-col justify-between rounded-[var(--radius-control)] border border-[var(--border)] bg-[var(--card)] p-2 shadow-[var(--shadow-control)]">
        <div className="space-y-1.5">
          {Array.from({ length: 5 }).map((_, idx) => (
            <div key={idx} className="h-1.5 w-full bg-[var(--foreground)]" />
          ))}
        </div>
        <span className="mt-1.5 font-mono text-[9px] text-[var(--foreground)]">5 items</span>
      </div>
    </div>
  );
}

function ChunkingVisual() {
  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="border border-[var(--border)] bg-[var(--muted)] px-3 py-1 font-mono text-[11px] tracking-[0.04em] text-[var(--muted-foreground)]">
        09123456789
      </div>
      <div className="border border-[var(--ring)] bg-[var(--card)] px-3 py-1 font-mono text-[12px] font-medium tracking-[0.04em] text-[var(--foreground)] shadow-[2px_2px_0_var(--ring)]">
        0912 <span className="text-[var(--ring)]">·</span> 345{" "}
        <span className="text-[var(--ring)]">·</span> 6789
      </div>
    </div>
  );
}

function WorkingMemoryVisual() {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-center gap-1.5">
        {[1, 2, 3, 4].map((slot) => (
          <span
            key={slot}
            className="flex h-7 w-7 items-center justify-center border border-[var(--border-strong)] bg-[var(--card)] font-mono text-[10px] font-medium text-[var(--foreground)]"
          >
            {slot}
          </span>
        ))}
        <span className="flex h-7 w-7 items-center justify-center border border-dashed border-[var(--border-strong)] bg-[var(--muted)] font-mono text-[10px] text-[var(--muted-foreground)] opacity-45">
          5
        </span>
      </div>
      <span className="font-mono text-[9px] text-[var(--muted-foreground)]">
        4 slots held · +1 dropped
      </span>
    </div>
  );
}

function CognitiveLoadVisual() {
  return (
    <div className="flex items-stretch gap-3">
      <div className="w-[94px] border border-[var(--border)] bg-[var(--muted)] p-2">
        <div className="space-y-1">
          <div className="h-2.5 w-full border border-[var(--border)] bg-[var(--card)]" />
          <div className="h-2.5 w-full border border-[var(--border)] bg-[var(--card)]" />
          <div className="h-2.5 w-full border border-[var(--border)] bg-[var(--card)]" />
          <div className="h-2.5 w-full border border-[var(--border)] bg-[var(--card)]" />
        </div>
        <div className="mt-1.5 font-mono text-[9px] text-[var(--muted-foreground)]">all at once</div>
      </div>
      <div className="flex w-[94px] flex-col justify-between rounded-[var(--radius-control)] border border-[var(--border)] bg-[var(--card)] p-2 shadow-[var(--shadow-control)]">
        <div>
          <div className="mb-1.5 font-mono text-[9px] text-[var(--muted-foreground)]">Step 1/3</div>
          <div className="h-5 w-full border border-[var(--ring)] bg-[var(--background)]" />
        </div>
        <div className="font-mono text-[9px] text-[var(--foreground)]">one focus</div>
      </div>
    </div>
  );
}

function SerialPositionVisual() {
  const items = ["01", "02", "03", "04", "05"];
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-center gap-1.5">
        {items.map((label, idx) => {
          const edge = idx === 0 || idx === items.length - 1;
          return (
            <span
              key={label}
              className="flex h-8 w-8 items-center justify-center font-mono text-[10px]"
              style={{
                border: edge ? "1.5px solid var(--ring)" : "1px solid var(--border)",
                background: edge ? "var(--card)" : "var(--muted)",
                color: edge ? "var(--foreground)" : "var(--muted-foreground)",
                boxShadow: edge ? "2px 2px 0 var(--ring)" : "none",
              }}
            >
              {label}
            </span>
          );
        })}
      </div>
      <span className="font-mono text-[9px] text-[var(--muted-foreground)]">
        first &amp; last recalled best
      </span>
    </div>
  );
}

function ZeigarnikVisual() {
  const [done, setDone] = useState(false);
  const pct = done ? 100 : 70;
  return (
    <div
      role="presentation"
      onClick={() => setDone((prev) => !prev)}
      className="w-[194px] cursor-pointer select-none border border-[var(--border)] bg-[var(--card)] p-2.5"
    >
      <div className="mb-1.5 flex items-center justify-between font-mono text-[10px]">
        <span className="text-[var(--foreground)]">Profile {pct}%</span>
        <span className="text-[var(--muted-foreground)]">{done ? "done" : "1 left"}</span>
      </div>
      <div className="mb-2 h-1.5 w-full bg-[var(--muted)]">
        <div
          className="h-full bg-[var(--ring)] transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="space-y-1 font-mono text-[9px]">
        <div className="flex items-center gap-1.5 text-[var(--muted-foreground)]">
          <span className="inline-block h-2 w-2 bg-[var(--foreground)]" />
          <span>Add bio</span>
        </div>
        <div className="flex items-center gap-1.5 text-[var(--foreground)]">
          <span
            className="inline-block h-2 w-2 border"
            style={{
              borderColor: "var(--ring)",
              background: done ? "var(--ring)" : "transparent",
            }}
          />
          <span>{done ? "Avatar added" : "Add avatar (click)"}</span>
        </div>
      </div>
    </div>
  );
}

function PeakEndVisual() {
  return (
    <svg viewBox="0 0 210 78" className="h-[78px] w-[210px]">
      <line
        x1="14"
        y1="62"
        x2="196"
        y2="62"
        stroke="var(--border)"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <polyline
        points="18,52 54,48 86,52 114,18 144,50 186,26"
        fill="none"
        stroke="var(--foreground)"
        strokeWidth="1.75"
      />
      <rect x="110" y="14" width="8" height="8" fill="var(--ring)" />
      <rect x="182" y="22" width="8" height="8" fill="var(--ring)" />
      <text
        x="114"
        y="10"
        textAnchor="middle"
        fill="var(--ring)"
        fontSize="9"
        fontFamily="var(--font-geist-mono), monospace"
      >
        Peak
      </text>
      <text
        x="186"
        y="18"
        textAnchor="middle"
        fill="var(--ring)"
        fontSize="9"
        fontFamily="var(--font-geist-mono), monospace"
      >
        End
      </text>
    </svg>
  );
}

function GoalGradientVisual() {
  return (
    <div className="flex w-[204px] flex-col gap-2">
      <div className="grid grid-cols-4 gap-1">
        <span className="h-3 bg-[var(--chart-2)]" />
        <span className="h-3 bg-[var(--chart-3)]" />
        <span className="h-3 bg-[var(--chart-4)]" />
        <span className="h-3 rounded-[var(--radius-xs)] bg-[var(--ring)] shadow-[var(--shadow-control)]" />
      </div>
      <div className="flex items-center justify-between font-mono text-[9px] text-[var(--muted-foreground)]">
        <span>1</span>
        <span>2</span>
        <span>3</span>
        <span className="font-medium text-[var(--ring)]">Done -&gt;</span>
      </div>
    </div>
  );
}

function FlowVisual() {
  return (
    <svg viewBox="0 0 196 86" className="h-[86px] w-[196px]">
      <polygon
        points="24,68 158,10 184,10 50,68"
        fill="var(--ring)"
        fillOpacity="0.16"
      />
      <line x1="24" y1="68" x2="158" y2="10" stroke="var(--ring)" strokeWidth="1" strokeDasharray="3 2" />
      <line x1="50" y1="68" x2="184" y2="10" stroke="var(--ring)" strokeWidth="1" strokeDasharray="3 2" />
      <line x1="24" y1="8" x2="24" y2="68" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="24" y1="68" x2="186" y2="68" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="34" y="24" fill="var(--muted-foreground)" fontSize="8.5" fontFamily="var(--font-geist-mono), monospace">
        Too hard
      </text>
      <text x="104" y="42" textAnchor="middle" fill="var(--ring)" fontSize="9.5" fontWeight="600" fontFamily="var(--font-geist-mono), monospace">
        Flow
      </text>
      <text x="136" y="61" fill="var(--muted-foreground)" fontSize="8.5" fontFamily="var(--font-geist-mono), monospace">
        Too easy
      </text>
      <text x="184" y="80" textAnchor="end" fill="var(--muted-foreground)" fontSize="8.5" fontFamily="var(--font-geist-mono), monospace">
        Skill -&gt;
      </text>
    </svg>
  );
}

function TeslersVisual() {
  return (
    <div className="flex w-[204px] flex-col gap-2">
      <div className="flex h-7 w-full border border-[var(--border-strong)] bg-[var(--card)]">
        <div className="flex w-[22%] items-center justify-center bg-[var(--ring)] font-mono text-[9px] font-medium text-[var(--primary-foreground)]">
          User
        </div>
        <div className="flex w-[78%] items-center justify-center bg-[var(--muted)] font-mono text-[9px] text-[var(--foreground)]">
          System absorbs complexity
        </div>
      </div>
      <span className="text-center font-mono text-[9px] text-[var(--muted-foreground)]">
        same total weight, lighter UI
      </span>
    </div>
  );
}

function OccamsRazorVisual() {
  return (
    <svg viewBox="0 0 210 74" className="h-[74px] w-[210px]">
      <polyline
        points="26,24 64,12 96,30 132,12 184,24"
        fill="none"
        stroke="var(--muted-foreground)"
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />
      <line
        x1="26"
        y1="52"
        x2="184"
        y2="52"
        stroke="var(--ring)"
        strokeWidth="2"
      />
      <rect x="18" y="18" width="12" height="12" fill="var(--muted)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <rect x="180" y="18" width="12" height="12" fill="var(--muted)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <rect x="18" y="46" width="12" height="12" fill="var(--card)" stroke="var(--ring)" strokeWidth="2" />
      <rect x="180" y="46" width="12" height="12" fill="var(--card)" stroke="var(--ring)" strokeWidth="2" />
      <text x="105" y="68" textAnchor="middle" fill="var(--foreground)" fontSize="9" fontFamily="var(--font-geist-mono), monospace">
        direct path wins
      </text>
    </svg>
  );
}

function ParetoPrincipleVisual() {
  return (
    <div className="flex w-[198px] flex-col gap-2">
      <div className="flex items-center gap-2">
        <span className="w-10 font-mono text-[9px] text-[var(--ring)]">20%</span>
        <div className="h-3.5 flex-1 border border-[var(--border)] bg-[var(--muted)]">
          <div className="h-full w-[20%] bg-[var(--ring)]" />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="w-10 font-mono text-[9px] text-[var(--foreground)]">80%</span>
        <div className="h-3.5 flex-1 border border-[var(--border)] bg-[var(--muted)]">
          <div className="h-full w-[80%] bg-[var(--foreground)]" />
        </div>
      </div>
      <span className="text-center font-mono text-[9px] text-[var(--muted-foreground)]">
        20% of features -&gt; 80% of value
      </span>
    </div>
  );
}

function ParkinsonsVisual() {
  return (
    <div className="flex w-[204px] flex-col gap-2.5">
      <div className="flex items-center gap-2">
        <span className="w-7 font-mono text-[9px] text-[var(--foreground)]">15m</span>
        <div className="h-5 w-16 border border-[var(--ring)] bg-[var(--ring)] px-1.5 font-mono text-[9px] leading-5 text-[var(--primary-foreground)]">
          Task
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="w-7 font-mono text-[9px] text-[var(--muted-foreground)]">2h</span>
        <div className="h-5 flex-1 border border-[var(--border-strong)] bg-[var(--muted)] px-1.5 font-mono text-[9px] leading-5 text-[var(--muted-foreground)]">
          Same task stretched
        </div>
      </div>
    </div>
  );
}

function CognitiveBiasVisual() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="w-[98px] border border-[var(--ring)] bg-[var(--card)] p-2 shadow-[2px_2px_0_var(--ring)]">
        <div className="mb-1 flex items-center justify-between">
          <span className="h-2.5 w-2.5 bg-[var(--ring)]" />
          <span className="font-mono text-[8.5px] text-[var(--ring)]">Default</span>
        </div>
        <div className="font-mono text-[10px] font-medium text-[var(--foreground)]">Annual</div>
      </div>
      <div className="w-[88px] border border-[var(--border)] bg-[var(--muted)] p-2 opacity-70">
        <div className="mb-1 flex items-center justify-between">
          <span className="h-2.5 w-2.5 border border-[var(--border-strong)] bg-[var(--card)]" />
        </div>
        <div className="font-mono text-[10px] text-[var(--muted-foreground)]">Monthly</div>
      </div>
    </div>
  );
}

const visualRegistry: Record<LawId, () => ReactNode> = {
  proximity: () => <ProximityVisual />,
  similarity: () => <SimilarityVisual />,
  "common-region": () => <CommonRegionVisual />,
  "uniform-connectedness": () => <UniformConnectednessVisual />,
  pragnanz: () => <PragnanzVisual />,
  "von-restorff": () => <VonRestorffVisual />,
  "selective-attention": () => <SelectiveAttentionVisual />,
  "aesthetic-usability": () => <AestheticUsabilityVisual />,
  hicks: () => <HicksVisual />,
  "choice-overload": () => <ChoiceOverloadVisual />,
  fitts: () => <FittsVisual />,
  "doherty-threshold": () => <DohertyThresholdVisual />,
  jakobs: () => <JakobsVisual />,
  "mental-model": () => <MentalModelVisual />,
  "paradox-of-active-user": () => <ParadoxOfActiveUserVisual />,
  postels: () => <PostelsVisual />,
  millers: () => <MillersVisual />,
  chunking: () => <ChunkingVisual />,
  "working-memory": () => <WorkingMemoryVisual />,
  "cognitive-load": () => <CognitiveLoadVisual />,
  "serial-position": () => <SerialPositionVisual />,
  zeigarnik: () => <ZeigarnikVisual />,
  "peak-end": () => <PeakEndVisual />,
  "goal-gradient": () => <GoalGradientVisual />,
  flow: () => <FlowVisual />,
  teslers: () => <TeslersVisual />,
  "occams-razor": () => <OccamsRazorVisual />,
  "pareto-principle": () => <ParetoPrincipleVisual />,
  parkinsons: () => <ParkinsonsVisual />,
  "cognitive-bias": () => <CognitiveBiasVisual />,
};

type LawVisualProps = {
  id: LawId;
};

export function LawVisual({ id }: LawVisualProps) {
  return (
    <div className="portfolio-law-visual" aria-hidden="true">
      {visualRegistry[id]()}
    </div>
  );
}
