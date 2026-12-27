"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  DEFAULT_NOTE_LOCALE,
  NOTE_LOCALE_STORAGE_KEY,
  isNoteLocale,
  type NoteLocale,
} from "@/lib/note-locale";

type NoteLocaleContextValue = {
  locale: NoteLocale;
  setLocale: (next: NoteLocale) => void;
  isFa: boolean;
};

const NoteLocaleContext = createContext<NoteLocaleContextValue>({
  locale: DEFAULT_NOTE_LOCALE,
  setLocale: () => {},
  isFa: false,
});

export function NoteLocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<NoteLocale>(DEFAULT_NOTE_LOCALE);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const queryLang = params.get("lang");
      if (isNoteLocale(queryLang)) {
        setLocaleState(queryLang);
        window.localStorage.setItem(NOTE_LOCALE_STORAGE_KEY, queryLang);
        return;
      }

      const stored = window.localStorage.getItem(NOTE_LOCALE_STORAGE_KEY);
      if (isNoteLocale(stored)) {
        setLocaleState(stored);
      }
    } catch {
      // Ignore storage/URL access errors in restricted contexts.
    }
  }, []);

  const setLocale = useCallback((next: NoteLocale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(NOTE_LOCALE_STORAGE_KEY, next);
      if (window.location.pathname.startsWith("/notes")) {
        const url = new URL(window.location.href);
        if (next === DEFAULT_NOTE_LOCALE) {
          url.searchParams.delete("lang");
        } else {
          url.searchParams.set("lang", next);
        }
        window.history.replaceState(window.history.state, "", url.toString());
      }
    } catch {
      // Ignore history/storage errors.
    }
  }, []);

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      isFa: locale === "fa",
    }),
    [locale, setLocale],
  );

  return <NoteLocaleContext.Provider value={value}>{children}</NoteLocaleContext.Provider>;
}

export function useNoteLocale() {
  return useContext(NoteLocaleContext);
}
