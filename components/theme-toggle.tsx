"use client";

import { useEffect, useState } from "react";

type Theme = "dark" | "light";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
  }, []);

  function toggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      className="pixel-btn pixel-btn-secondary h-8 px-2.5 text-[11px]"
    >
      <span
        aria-hidden="true"
        className={
          isDark
            ? "inline-block size-2 bg-signal"
            : "inline-block size-2 border-2 border-foreground bg-transparent"
        }
      />
      <span>{isDark ? "DARK" : "LIGHT"}</span>
    </button>
  );
}
