import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";

import { ChatView } from "@/components/chat/chat-view";
import { profile } from "@/lib/profile-data";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Ask my AI",
  description: `Ask ${profile.name}'s AI about his experience, projects, and technical skills.`,
  path: "/chat",
});

export default function ChatPage() {
  return (
    <main id="main" className="portfolio-shell portfolio-chat-shell">
      <header className="portfolio-header portfolio-chat-header">
        <nav aria-label="Page navigation">
          <Link href="/" className="portfolio-quiet-link">
            <ArrowLeftIcon aria-hidden="true" className="size-3.5" /> Portfolio
          </Link>
        </nav>
        <div className="text-right">
          <Link href="/" className="font-heading text-type-body font-semibold tracking-[-0.015em] leading-[1.2] text-foreground hover:underline">
            {profile.name}
          </Link>
          <p className="mt-1 font-mono text-type-caption leading-[1.4] text-muted-foreground">{profile.noun}</p>
        </div>
      </header>
      <h1 className="sr-only">Ask Amir’s AI</h1>
      <div id="chat-content"><ChatView /></div>
    </main>
  );
}
