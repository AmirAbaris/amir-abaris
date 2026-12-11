import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";

import { ChatView } from "@/components/chat/chat-view";
import { profile } from "@/lib/profile-data";

export const metadata: Metadata = {
  title: "Ask my AI",
  description: `Ask ${profile.name}'s AI about his experience, projects, and technical skills.`,
  alternates: { canonical: "/chat" },
  openGraph: { url: "/chat" },
};

export default function ChatPage() {
  return (
    <main id="main" className="portfolio-shell portfolio-chat-shell">
      <header className="portfolio-header portfolio-chat-header">
        <nav aria-label="Page navigation">
          <Link href="/" className="portfolio-quiet-link">
            <ArrowLeftIcon aria-hidden="true" className="size-3.5" /> Back to portfolio
          </Link>
        </nav>
        <div className="text-right">
          <Link href="/" className="font-pixel text-[16px] font-medium tracking-[0.02em] text-foreground hover:underline">
            {profile.name}
          </Link>
          <p className="mt-1 font-mono text-[12px] text-muted-foreground">{profile.noun}</p>
        </div>
      </header>
      <h1 className="sr-only">Ask Amir&apos;s AI</h1>
      <div id="chat-content"><ChatView /></div>
    </main>
  );
}
