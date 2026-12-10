"use client";

import type { ReactNode } from "react";
import type { BundledLanguage } from "shiki";
import { Plug } from "lucide-react";
import { siClaude, siClaudecode, siCursor } from "simple-icons";
import { CodeBlock, CodeBlockCopyButton } from "@/components/ai-elements/code-block";
import { ChatGptMark } from "@/components/brand/AppLogos";
import { BrandIcon, FileLogo } from "@/components/brand/Logo";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { slug } from "@/lib/slug";
import { MCP_CONNECT } from "@/lib/mcp-tools";

const MARKS: Record<string, ReactNode> = {
  Claude: <BrandIcon icon={siClaude} />,
  ChatGPT: <ChatGptMark />,
  "Claude Code": <BrandIcon icon={siClaudecode} />,
  Cursor: <BrandIcon icon={siCursor} />,
  "VS Code": <FileLogo name="vscode" size={16} />,
  n8n: <FileLogo name="n8n" size={16} />,
};
/** Shiki's plain-text language: an address and a command read best uncoloured, and keep full contrast. */
const PLAIN = "text" as BundledLanguage;

const mark = (app: string) => MARKS[app] ?? <Plug />;

function Copyable({ label, code }: { label: string; code: string }) {
  return (
    <div>
      <p className="text-[13px] font-semibold text-[var(--ink)]">{label}</p>
      <CodeBlock code={code} language={PLAIN} className="mt-2 rounded-xl border-[var(--line)] bg-white [&_pre]:py-3.5 [&_pre]:pr-12 [&_pre]:whitespace-pre-wrap [&_pre]:[overflow-wrap:anywhere] shadow-[0_1px_2px_rgba(11,11,18,.04)]">
        <CodeBlockCopyButton aria-label={`Copy ${label.toLowerCase()}`} className="size-8 cursor-pointer" />
      </CodeBlock>
    </div>
  );
}

/** The connect steps for each app, one app at a time: its logo on the tab, the address to copy, then the numbered steps. */
export function ConnectTabs({ url }: { url: string }) {
  return (
    <Tabs defaultValue={slug(MCP_CONNECT[0]!.app)} className="mt-10 gap-10">
      <TabsList aria-label="Connect an app" className="mx-auto h-auto flex-wrap justify-center gap-2 bg-transparent p-0 group-data-[orientation=horizontal]/tabs:h-auto">
        {MCP_CONNECT.map((x) => (
          <TabsTrigger
            key={x.app}
            value={slug(x.app)}
            className="h-auto flex-none cursor-pointer gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-[var(--soft)] shadow-[0_0_0_1px_var(--line)] transition-colors hover:text-[var(--ink)] data-[state=active]:bg-[var(--ink)] data-[state=active]:text-white data-[state=active]:shadow-none [&_img]:size-4 [&_svg]:size-4 data-[state=active]:[&_svg]:fill-current"
          >
            <span className="flex" aria-hidden="true">
              {mark(x.app)}
            </span>
            {x.app}
          </TabsTrigger>
        ))}
      </TabsList>
      {MCP_CONNECT.map((c) => (
        <TabsContent key={c.app} value={slug(c.app)} className="mx-auto grid w-full max-w-[1040px] data-[state=inactive]:hidden gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14">
          <div className="flex flex-col gap-6">
            <Copyable label="The address" code={url} />
            {c.code && <Copyable label={c.code.label} code={c.code.text(url)} />}
            <p className="text-[14px] leading-relaxed text-[var(--soft)]">No API key. The app opens takewon, you sign in, pick the team and allow it.</p>
          </div>
          <ol className="flex flex-col">
            {c.steps.map((s, i) => (
              <li key={s} className="flex gap-4 border-t border-[var(--line)] py-5 first:border-t-0 first:pt-0">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] font-display text-[15px] text-[var(--accent-ink)]" aria-hidden="true">
                  {i + 1}
                </span>
                <p className="pt-1 text-[16px] leading-relaxed text-[var(--ink)]">{s}</p>
              </li>
            ))}
          </ol>
        </TabsContent>
      ))}
    </Tabs>
  );
}
