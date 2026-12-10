import { GraduationCapIcon } from "lucide-react";

import { education } from "@/lib/site-data";

export function EducationSection() {
  return (
    <section id="education" aria-labelledby="education-heading">
      <div className="pixel-section-heading">
        <h2 id="education-heading">Education</h2>
        <span className="pixel-section-line" aria-hidden="true" />
      </div>

      <div className="pixel-panel p-5">
        <div className="flex items-start gap-3.5">
          <span className="flex size-9 shrink-0 items-center justify-center border-2 border-border-strong bg-surface-raised text-foreground">
            <GraduationCapIcon aria-hidden="true" className="size-4" strokeWidth={1.8} />
          </span>
          <div className="min-w-0">
            <h3 className="font-pixel text-sm text-foreground sm:text-base">
              {education.institution}
            </h3>
            <p className="mt-1 text-sm text-foreground/90">{education.degree}</p>
            <p className="mt-2 font-mono text-xs text-muted-foreground">
              {education.duration} · {education.location}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
