import { ArrowUpRightIcon } from "lucide-react";

import { LawVisual } from "@/components/laws-of-ux-visuals";
import {
  UX_LAWS_SOURCE,
  getLawsByGroup,
  uxLawGroups,
} from "@/lib/laws-of-ux-data";

export function LawsOfUxSection() {
  return (
    <section
      id="laws-of-ux"
      aria-labelledby="laws-of-ux-heading"
      className="portfolio-section"
    >
      <div className="portfolio-section-heading">
        <h2 id="laws-of-ux-heading">Laws of UX</h2>
        <a
          href={UX_LAWS_SOURCE.href}
          target="_blank"
          rel="noopener noreferrer"
          className="portfolio-quiet-link portfolio-clickable"
        >
          lawsofux.com
          <ArrowUpRightIcon aria-hidden="true" className="size-3" />
        </a>
      </div>

      <p className="portfolio-note-section-lead">
        Thirty psychology rules that explain how people read, decide, and use
        interfaces. I keep this visual cheat sheet here while building, adapted
        from{" "}
        <a
          href={UX_LAWS_SOURCE.href}
          target="_blank"
          rel="noopener noreferrer"
          className="portfolio-law-source-link"
        >
          {UX_LAWS_SOURCE.author}&apos;s {UX_LAWS_SOURCE.name}
        </a>
        .
      </p>

      <div className="portfolio-law-groups">
        {uxLawGroups.map((group) => {
          const laws = getLawsByGroup(group.id);

          return (
            <div key={group.id} className="portfolio-law-group">
              <div className="portfolio-law-group-header">
                <h3 className="portfolio-law-group-title">{group.title}</h3>
                <span className="portfolio-law-group-count">
                  {String(laws.length).padStart(2, "0")}
                </span>
              </div>
              <p className="portfolio-law-group-desc">{group.description}</p>

              <div className="portfolio-law-grid">
                {laws.map((law) => (
                  <article key={law.id} className="portfolio-law-card">
                    <LawVisual id={law.id} />
                    <div className="portfolio-law-body">
                      <h4 className="portfolio-law-name">{law.name}</h4>
                      <p className="portfolio-law-explanation">
                        {law.explanation}
                      </p>
                      <p className="portfolio-law-example">{law.example}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
