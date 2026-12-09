import type { Metadata } from "next";
import Link from "next/link";
import { Play, BookOpen, Hammer, MessageSquareText, Search, ShieldCheck } from "lucide-react";
import { ProductHero, productMetadata } from "@/components/ProductPage";
import { AiGaps } from "@/components/product/AiGaps";
import { AppsFlow } from "@/components/product/AppsFlow";
import { AskDemo } from "@/components/product/AskDemo";
import { ConnectTabs } from "@/components/product/ConnectTabs";
import { EarlyAccess } from "@/components/sections/EarlyAccess";
import { Faq } from "@/components/sections/Faq";
import { MCP_URL } from "@/lib/contact";
import { MCP_TOOLS } from "@/lib/mcp-tools";

const PATH = "/ai-apps";
const LEDE =
  "Ask Claude, ChatGPT, Cursor or any app that connects to remote MCP servers to run your automations, check how a run went or build a new automation. takewon does the work and the app shows you the result.";

/** What it does, each with the facts the docs give. */
const ROWS = [
  { icon: <MessageSquareText className="size-5" />, title: "Ask in plain words", body: "Run an automation on your latest upload, ask how a run went, or see what is waiting for your review. The finished files come back as links." },
  { icon: <Hammer className="size-5" />, title: "Build automations from the chat", body: "Describe an automation and the app saves it as a draft. Nothing runs until it is published, and then every new upload runs on plain editing steps, with no AI on each video." },
  { icon: <ShieldCheck className="size-5" />, title: "It asks before it changes anything", body: "Before it starts, changes, sends or decides anything, the app asks you to confirm. It acts as you, in the one team you picked." },
];

const GROUP_ICON: Record<string, React.ReactNode> = {
  "Look things up": <Search className="size-5" />,
  "Make and change": <Hammer className="size-5" />,
  "Run and review": <Play className="size-5" />,
  Storyboards: <BookOpen className="size-5" />,
  "Carousels and help": <MessageSquareText className="size-5" />,
};

const QUESTIONS = [
  { q: "Do I need an API key?", a: "No. Every app signs in to takewon as you, with the same sign-in you use in the dashboard. There are no API keys to make or look after." },
  { q: "Which apps work?", a: "Claude, ChatGPT, Cursor, VS Code, Claude Code, n8n, and any app that connects to remote MCP servers." },
  { q: "Can it post to social networks?", a: "No. Runs give you files, and you post them. It also doesn't make videos from a text prompt: it works on your team's own recordings." },
  { q: "How do I remove access?", a: "Under Settings, MCP in the dashboard, every app you allowed is listed. Remove one and it stops working at once." },
];

export const metadata: Metadata = productMetadata("Use from AI Apps", LEDE, PATH);

export default function AiAppsProductPage() {
  return (
    <>
      <ProductHero href={PATH} title="Run takewon from inside your AI app" lede={LEDE} second={{ label: "View the Setup Guide", href: "/docs/ai-apps" }} />

      <section data-clip="Apps" aria-label="AI apps that work with takewon" className="pb-[clamp(40px,6vw,80px)]">
        <div className="wrap">
          <AppsFlow />
          <p className="mx-auto mt-6 max-w-[52ch] text-center text-[15px] text-[var(--soft)]">Works with Claude, ChatGPT, Cursor, VS Code, Claude Code, n8n and any app that connects to remote MCP servers.</p>
        </div>
      </section>

      <section id="before" data-clip="Before" aria-labelledby="before-title" className="py-[clamp(48px,7vw,96px)]">
        <div className="wrap">
          <h2 id="before-title" className="mx-auto max-w-[22ch] text-center text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[1.1] tracking-[-0.03em]">
            An AI app on its own can&rsquo;t see your videos
          </h2>
          <AiGaps />
        </div>
      </section>

      <section data-clip="Now" aria-labelledby="now-title" className="py-[clamp(48px,7vw,96px)]">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <h2 id="now-title" className="text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[1.1] tracking-[-0.03em]">
              Now the app works on your takewon
            </h2>
            <p className="mt-3 max-w-[48ch] text-[17px] text-[var(--soft)]">Connect once, then ask. Try the chat: say yes or no to the run.</p>
            <ul className="mt-8 flex flex-col gap-6">
              {ROWS.map((r) => (
                <li key={r.title} className="flex gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-ink)]" aria-hidden="true">
                    {r.icon}
                  </span>
                  <div>
                    <h3 className="font-display text-[1.05rem] text-[var(--ink)]">{r.title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-[var(--soft)]">{r.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <AskDemo />
        </div>
      </section>

      <section data-clip="Connect" aria-labelledby="connect-title" className="py-[clamp(48px,7vw,96px)]">
        <div className="wrap">
          <h2 id="connect-title" className="text-center text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[1.1] tracking-[-0.03em]">
            How to connect your AI app
          </h2>
          <p className="mx-auto mt-3 max-w-[50ch] text-center text-[17px] text-[var(--soft)]">
            Every app takes the same address and signs in the same way. Pick yours, or read <Link href="/docs/ai-apps" className="text-[var(--accent-ink)] underline underline-offset-4">the full setup guide</Link>.
          </p>
          <ConnectTabs url={MCP_URL} />
        </div>
      </section>

      <section data-clip="Tools" aria-labelledby="tools-title" className="py-[clamp(48px,7vw,96px)]">
        <div className="wrap">
          <h2 id="tools-title" className="text-center text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[1.1] tracking-[-0.03em]">
            Everything it can do
          </h2>
          <p className="mx-auto mt-3 max-w-[50ch] text-center text-[17px] text-[var(--soft)]">These are the tools your AI app gets. It asks you before it starts, changes or sends anything.</p>
          <div className="mx-auto mt-12 max-w-[1120px] columns-1 gap-x-14 sm:columns-2 lg:columns-3">
            {MCP_TOOLS.map((t) => (
              <div key={t.group} className="mb-12 break-inside-avoid">
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-ink)] [&_svg]:size-[18px]" aria-hidden="true">
                    {GROUP_ICON[t.group]}
                  </span>
                  <h3 className="font-display text-[1.1rem] text-[var(--ink)]">{t.group}</h3>
                </div>
                <ul className="mt-4" aria-label={t.group}>
                  {t.items.map(([name, what]) => (
                    <li key={name} className="border-t border-[var(--line)] py-3">
                      <p className="text-[15px] font-semibold text-[var(--ink)]">{name}</p>
                      <p className="mt-0.5 text-[14px] leading-snug text-[var(--soft)]">{what}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Faq items={QUESTIONS} />
      <EarlyAccess />
    </>
  );
}
