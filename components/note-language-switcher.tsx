"use client";

import { useNoteLocale } from "@/components/note-locale-provider";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";

type NoteLanguageSwitcherProps = {
  className?: string;
};

export function NoteLanguageSwitcher({ className }: NoteLanguageSwitcherProps) {
  const { locale, setLocale } = useNoteLocale();

  return (
    <ToggleGroup
      type="single"
      size="sm"
      spacing={0}
      value={locale}
      onValueChange={(value) => {
        if (value === "en" || value === "fa") {
          setLocale(value);
        }
      }}
      aria-label="Note language"
      className={cn("portfolio-lang-switch", className)}
    >
      <ToggleGroupItem
        value="en"
        data-lang="en"
        className="portfolio-lang-switch-btn h-6.5 min-w-9 rounded-full px-2.5 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
      >
        EN
      </ToggleGroupItem>
      <ToggleGroupItem
        value="fa"
        data-lang="fa"
        lang="fa"
        className="portfolio-lang-switch-btn h-6.5 min-w-9 rounded-full px-2.5 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
      >
        فا
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
