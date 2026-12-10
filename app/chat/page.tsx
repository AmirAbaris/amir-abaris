import type { Metadata } from "next";

import { ChatView } from "@/components/chat/chat-view";
import { PixelTopbar } from "@/components/pixel-topbar";
import { profile } from "@/lib/profile-data";

export const metadata: Metadata = {
  title: "AI Clone",
  description: `Ask ${profile.name}'s AI clone about his experience, projects, and technical skills.`,
  alternates: { canonical: "/chat" },
  openGraph: { url: "/chat" },
};

export default function ChatPage() {
  return (
    <div className="pixel-chat-shell flex h-dvh min-h-[28rem] flex-col">
      <PixelTopbar mode="chat" />
      <main
        id="main"
        className="pixel-chat-main mx-auto flex w-full max-w-[820px] min-h-0 flex-1 flex-col px-4 sm:px-6"
      >
        <h1 className="sr-only">Chat with Amir&apos;s AI clone</h1>
        <ChatView />
      </main>
    </div>
  );
}
