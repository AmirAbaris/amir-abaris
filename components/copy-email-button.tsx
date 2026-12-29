"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

type CopyEmailButtonProps = {
  email: string;
  label?: string;
};

const COPIED_RESET_MS = 2000;

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea copy fallback.
    }
  }

  if (typeof document === "undefined") {
    return false;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  textarea.style.pointerEvents = "none";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    document.body.removeChild(textarea);
  }
}

export function CopyEmailButton({ email, label = "Get in touch" }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    const ok = await copyTextToClipboard(email);
    if (!ok) {
      return;
    }

    setCopied(true);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setCopied(false);
      timeoutRef.current = null;
    }, COPIED_RESET_MS);
  }

  return (
    <>
      <Button
        type="button"
        variant={copied ? "default" : "outline"}
        onClick={handleCopy}
        data-copied={copied ? "true" : "false"}
        title={`Copy ${email}`}
        aria-label={copied ? `Email copied: ${email}` : `${label} — copy ${email}`}
        className="portfolio-button portfolio-button-secondary portfolio-copy-button data-[copied=true]:border-primary data-[copied=true]:bg-primary data-[copied=true]:text-primary-foreground data-[copied=true]:hover:bg-primary data-[copied=true]:hover:text-primary-foreground"
      >
        <span className="portfolio-copy-label-stack">
          <span className="portfolio-copy-layer portfolio-copy-layer-idle" aria-hidden={copied}>
            {label}
          </span>
          <span className="portfolio-copy-layer portfolio-copy-layer-copied" aria-hidden={!copied}>
            <CheckIcon aria-hidden="true" className="size-3.5" />
            <span>Email copied</span>
          </span>
        </span>
      </Button>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? `Copied ${email} to clipboard.` : ""}
      </span>
    </>
  );
}
