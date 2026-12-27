"use client";

import { ArrowUpRightIcon } from "lucide-react";

import { LawVisual } from "@/components/laws-of-ux-visuals";
import { useNoteLocale } from "@/components/note-locale-provider";
import {
  UX_LAWS_SOURCE,
  getLawsByGroup,
  getLocalizedLawGroups,
} from "@/lib/laws-of-ux-data";
import { toPersianDigits } from "@/lib/note-locale";

export function LawsOfUxSection() {
  const { locale, isFa } = useNoteLocale();
  const groups = getLocalizedLawGroups(locale);

  return (
    <div className="portfolio-note-block">
      <p className="portfolio-note-prose">
        {isFa ? (
          <>
            منبع:{" "}
            <a
              href={UX_LAWS_SOURCE.href}
              target="_blank"
              rel="noopener noreferrer"
              className="portfolio-law-source-link inline-flex items-center gap-1"
            >
              <bdi dir="ltr">
                {UX_LAWS_SOURCE.name} by {UX_LAWS_SOURCE.author}
              </bdi>
              <ArrowUpRightIcon aria-hidden="true" className="portfolio-rtl-flip size-3.5 shrink-0" />
            </a>
            . تمام توضیح‌ها و تصویرسازی‌های کدنویسی‌شده‌ی زیر بازنویسی و طراحی شده‌اند.
          </>
        ) : (
          <>
            Source:{" "}
            <a
              href={UX_LAWS_SOURCE.href}
              target="_blank"
              rel="noopener noreferrer"
              className="portfolio-law-source-link inline-flex items-center gap-1"
            >
              {UX_LAWS_SOURCE.name} by {UX_LAWS_SOURCE.author}
              <ArrowUpRightIcon aria-hidden="true" className="size-3.5 shrink-0" />
            </a>
            . Every explanation and coded visual below is original.
          </>
        )}
      </p>

      <div className="portfolio-law-groups mt-8">
        {groups.map((group) => {
          const laws = getLawsByGroup(group.id, locale);
          const countLabel = isFa
            ? toPersianDigits(String(laws.length).padStart(2, "0"))
            : String(laws.length).padStart(2, "0");

          return (
            <section
              key={group.id}
              aria-labelledby={`laws-group-${group.id}`}
              className="portfolio-law-group"
            >
              <div className="portfolio-law-group-header">
                <h2
                  id={`laws-group-${group.id}`}
                  className="portfolio-law-group-title"
                >
                  {group.title}
                </h2>
                <span className="portfolio-law-group-count">{countLabel}</span>
              </div>
              <p className="portfolio-law-group-desc">{group.description}</p>

              <div className="portfolio-law-grid">
                {laws.map((law) => (
                  <article key={law.id} className="portfolio-law-card">
                    <div dir="ltr">
                      <LawVisual id={law.id} />
                    </div>
                    <div className="portfolio-law-body">
                      <h3 className="portfolio-law-name">{law.name}</h3>
                      <p className="portfolio-law-explanation">
                        {law.explanation}
                      </p>
                      <p className="portfolio-law-example">{law.example}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
