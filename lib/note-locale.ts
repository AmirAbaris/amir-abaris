export type NoteLocale = "en" | "fa";

export const DEFAULT_NOTE_LOCALE: NoteLocale = "en";
export const NOTE_LOCALE_STORAGE_KEY = "notes-locale";

export function isNoteLocale(value: string | null | undefined): value is NoteLocale {
  return value === "en" || value === "fa";
}

export function formatNoteDate(
  date: string,
  locale: NoteLocale,
  monthStyle: "long" | "short" = "long",
): string {
  const parsed = new Date(date);
  if (locale === "fa") {
    return new Intl.DateTimeFormat("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(parsed);
  }

  return new Intl.DateTimeFormat("en-US", {
    month: monthStyle,
    day: "numeric",
    year: "numeric",
  }).format(parsed);
}

const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"] as const;

export function toPersianDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)] ?? d);
}
