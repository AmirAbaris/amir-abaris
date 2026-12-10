import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

const components: Components = {
  h1: ({ children }) => (
    <h1 className="mt-4 mb-3 border-b-2 border-dashed border-border pb-1.5 font-pixel text-lg uppercase tracking-[0.04em] text-foreground first:mt-0">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="mt-3.5 mb-2.5 border-b-2 border-dashed border-border pb-1 font-pixel text-base uppercase tracking-[0.04em] text-foreground first:mt-0">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-3 mb-2 border-b border-dashed border-border pb-1 font-pixel text-sm uppercase tracking-[0.04em] text-foreground first:mt-0">
      {children}
    </h3>
  ),
  p: ({ children }) => <p className="[&:not(:last-child)]:mb-2">{children}</p>,
  ul: ({ children }) => (
    <ul className="list-disc space-y-1 pl-4 [&:not(:last-child)]:mb-2">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal space-y-1 pl-4 [&:not(:last-child)]:mb-2">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="pl-1">{children}</li>,
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-border-strong bg-surface-raised px-3 py-2 text-muted-foreground [&:not(:last-child)]:mb-2">
      {children}
    </blockquote>
  ),
  strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
  a: ({ children, href }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-signal underline underline-offset-2 hover:opacity-80"
    >
      {children}
    </a>
  ),
  pre: ({ children }) => (
    <pre className="overflow-x-auto rounded-none border-2 border-border bg-chrome p-3 font-mono text-xs shadow-[3px_3px_0px_var(--pixel-shadow)] [&:not(:last-child)]:mb-2 [&_code]:border-0 [&_code]:bg-transparent [&_code]:p-0">
      {children}
    </pre>
  ),
  code: ({ children }) => (
    <code className="rounded-none border border-border bg-surface-raised px-1.5 py-0.5 font-mono text-xs">
      {children}
    </code>
  ),
};

export function MessageMarkdown({ text }: { text: string }) {
  return (
    <div className="text-sm leading-relaxed">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {text}
      </ReactMarkdown>
    </div>
  );
}
