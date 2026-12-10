import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { ThemeToggle } from "@/components/theme-toggle";

interface PixelTopbarProps {
  mode?: "home" | "chat";
}

const HOME_NAV_LINKS = [
  { href: "#activity", label: "Activity" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
] as const;

export function PixelTopbar({ mode = "home" }: PixelTopbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-border bg-chrome/95 backdrop-blur-none pixel-dither">
      <div className="mx-auto flex h-14 max-w-[1080px] items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-foreground transition-colors hover:text-signal"
        >
          <BrandMark className="size-6 shrink-0" />
          <span className="font-pixel text-sm tracking-[0.08em]">AMIR.DEV</span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-3 sm:gap-5">
          {mode === "home" ? (
            <>
              <div className="hidden items-center gap-5 md:flex">
                {HOME_NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="font-pixel text-xs uppercase tracking-[0.06em] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <Link
                href="/chat"
                className="pixel-btn pixel-btn-signal h-8 px-3 text-[11px]"
              >
                AI Clone
              </Link>
            </>
          ) : (
            <Link
              href="/"
              className="pixel-btn pixel-btn-secondary h-8 px-3 text-[11px]"
            >
              ← Portfolio
            </Link>
          )}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
