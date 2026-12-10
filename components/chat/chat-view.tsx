"use client";

import { useState } from "react";
import { useChat } from "@ai-sdk/react";
import { SendIcon } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MessageMarkdown } from "@/components/chat/message-markdown";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Message,
  MessageAvatar,
  MessageContent,
} from "@/components/ui/message";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller";
import { profile } from "@/lib/profile-data";
import { cn } from "@/lib/utils";

const starterPrompts = [
  "Tell me about Diffly and your recent builds",
  "How do you work with AI agents and RAG?",
  "What full-stack or AI roles are you open to?",
];

function messageText(parts: { type: string; text?: string }[]) {
  return parts
    .filter((part) => part.type === "text")
    .map((part) => part.text)
    .join("");
}

function CloneAvatar() {
  return (
    <Avatar size="sm">
      <AvatarImage
        src="/images/real_aba.jpeg"
        alt={profile.name}
        className="object-cover"
      />
      <AvatarFallback>{profile.name.charAt(0)}</AvatarFallback>
    </Avatar>
  );
}

export function ChatView() {
  const { messages, sendMessage, regenerate, status, error } = useChat();
  const [input, setInput] = useState("");

  const isEmpty = messages.length === 0;
  const isThinking =
    status === "submitted" ||
    (status === "streaming" &&
      !messageText((messages.at(-1)?.parts as never[]) ?? []));

  function submit(text: string) {
    const trimmed = text.trim();
    if (!trimmed || status === "streaming" || status === "submitted") return;
    sendMessage({ text: trimmed });
    setInput("");
  }

  return (
    <div id="chat-content" className="flex h-full min-h-0 flex-1 flex-col">
      {isEmpty ? (
        <div className="flex min-h-0 flex-1 flex-col justify-end overflow-y-auto py-6">
          <div className="pixel-panel p-6 sm:p-8">
            <p className="font-pixel text-[11px] uppercase tracking-[0.1em] text-signal">
              ● INTERACTIVE RAG SESSION
            </p>
            <h2 className="mt-3 font-pixel text-2xl text-foreground sm:text-3xl">
              Chat with {profile.name.split(" ")[0]}&apos;s AI Clone
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Ask about my full-stack experience, open-source tools, AI/RAG builds, or the roles I&apos;m looking for.
            </p>
            <div className="mt-6 flex flex-col gap-2.5">
              {starterPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  className="pixel-btn pixel-btn-secondary h-auto min-h-9 justify-start text-left font-sans text-xs normal-case tracking-normal"
                  onClick={() => submit(prompt)}
                >
                  <span aria-hidden="true" className="font-pixel text-signal">
                    &gt;
                  </span>
                  <span>{prompt}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <MessageScrollerProvider autoScroll defaultScrollPosition="last-anchor">
          <MessageScroller className="min-h-0 flex-1">
            <MessageScrollerViewport>
              <MessageScrollerContent className="gap-6 px-1 py-6">
                {messages.map((message) => {
                  const align = message.role === "user" ? "end" : "start";
                  const text = messageText(message.parts as never[]);
                  if (message.role === "assistant" && !text) return null;
                  return (
                    <MessageScrollerItem
                      key={message.id}
                      messageId={message.id}
                      scrollAnchor={message.role === "user"}
                    >
                      <Message align={align}>
                        <MessageAvatar className="rounded-none bg-transparent">
                          {message.role === "user" ? (
                            <Avatar size="sm">
                              <AvatarFallback>YOU</AvatarFallback>
                            </Avatar>
                          ) : (
                            <CloneAvatar />
                          )}
                        </MessageAvatar>
                        <MessageContent>
                          <div
                            data-slot="bubble"
                            className={cn(
                              "w-fit max-w-[85%] min-w-0 px-3.5 py-2.5 text-sm leading-relaxed wrap-break-word",
                              message.role === "user"
                                ? "pixel-bubble-user self-end"
                                : "pixel-bubble-assistant",
                            )}
                          >
                            {message.role === "assistant" ? (
                              <MessageMarkdown text={text} />
                            ) : (
                              text
                            )}
                          </div>
                        </MessageContent>
                      </Message>
                    </MessageScrollerItem>
                  );
                })}
                {isThinking && (
                  <Message align="start">
                    <MessageAvatar className="rounded-none bg-transparent">
                      <CloneAvatar />
                    </MessageAvatar>
                    <MessageContent>
                      <div
                        role="status"
                        className="pixel-bubble-assistant inline-flex w-fit items-center gap-2.5 px-3.5 py-2.5"
                      >
                        <span
                          aria-hidden="true"
                          className="inline-block size-2.5 animate-pulse bg-signal"
                        />
                        <span className="font-pixel text-xs uppercase text-muted-foreground">
                          THINKING...
                        </span>
                      </div>
                    </MessageContent>
                  </Message>
                )}
                {error && (
                  <Message align="start">
                    <MessageAvatar className="rounded-none bg-transparent">
                      <CloneAvatar />
                    </MessageAvatar>
                    <MessageContent>
                      <div
                        data-slot="bubble"
                        className="w-fit max-w-[85%] min-w-0 border-2 border-destructive bg-destructive/10 px-3.5 py-3 text-sm text-destructive shadow-[3px_3px_0px_var(--pixel-shadow)]"
                      >
                        <span role="alert" className="block">
                          {error.message || "The chat service is unavailable right now."}
                        </span>
                        <button
                          type="button"
                          className="pixel-btn pixel-btn-secondary mt-3 text-[11px]"
                          onClick={() => regenerate()}
                        >
                          Retry message
                        </button>
                      </div>
                    </MessageContent>
                  </Message>
                )}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </MessageScrollerProvider>
      )}

      <div
        className={cn(
          "w-full shrink-0 border-t-2 pt-4 pb-5",
          isEmpty ? "border-transparent" : "border-dashed border-border",
        )}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit(input);
          }}
        >
          <div className="pixel-composer">
            <InputGroup className="h-11 border-0 bg-transparent has-[[data-slot=input-group-control]:focus-visible]:border-transparent has-[[data-slot=input-group-control]:focus-visible]:ring-0">
              <InputGroupInput
                placeholder="Ask me anything about my work…"
                aria-label="Ask about Amir's work"
                name="question"
                autoComplete="off"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    submit(input);
                  }
                }}
              />
              <InputGroupAddon align="inline-end">
                <InputGroupButton
                  type="submit"
                  variant="default"
                  size="sm"
                  className="h-8 gap-1.5 border-2 border-primary bg-primary px-3 font-pixel text-[11px] uppercase tracking-[0.05em] text-primary-foreground hover:bg-primary/90"
                  disabled={
                    !input.trim() ||
                    status === "streaming" ||
                    status === "submitted"
                  }
                  aria-label="Send message"
                >
                  <SendIcon aria-hidden="true" className="size-3.5" />
                  <span className="hidden sm:inline">Send</span>
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </div>
        </form>
      </div>
    </div>
  );
}
