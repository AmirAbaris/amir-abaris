"use client";

import { useNoteLocale } from "@/components/note-locale-provider";

type NoteLanguageSwitcherProps = {
  className?: string;
};

export function NoteLanguageSwitcher({ className }: NoteLanguageSwitcherProps) {
  const { locale, setLocale } = useNoteLocale();

  return (
    <div
      role="group"
      aria-label="Note language"
      className={className ? `portfolio-lang-switch ${className}` : "portfolio-lang-switch"}
    >
      <button
        type="button"
        data-lang="en"
        aria-pressed={locale === "en"}
        onClick={() => setLocale("en")}
        className="portfolio-lang-switch-btn"
      >
        EN
      </button>
      <button
        type="button"
        data-lang="fa"
        lang="fa"
        aria-pressed={locale === "fa"}
        onClick={() => setLocale("fa")}
        className="portfolio-lang-switch-btn"
      >
        فا
      </button>
    </div>
  );
}
