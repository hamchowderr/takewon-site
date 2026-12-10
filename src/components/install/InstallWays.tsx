"use client";

import { Bot, Gauge, KeyRound, LayoutDashboard, Monitor, Play, Server, SunMedium } from "lucide-react";
import Link from "next/link";
import { useReducedMotion } from "motion/react";
import { siClaude, siCursor } from "simple-icons";
import { BrandIcon } from "@/components/brand/Logo";
import { Snippet, SnippetCopyButton, SnippetHeader, SnippetTabsContent, SnippetTabsList, SnippetTabsTrigger } from "@/components/kibo-ui/snippet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Terminal, TypingAnimation } from "@/components/ui/terminal";
import { PROMPT_COMPUTER, PROMPT_SERVER, SERVER_COMMANDS } from "@/lib/install";

/** What the desktop app does, in the order the install guide gives it. */
export const APP_STEPS = [
  { icon: Gauge, title: "Checks your computer", body: "Cores, memory, free disk and Docker, and how to fix whatever falls short." },
  { icon: KeyRound, title: "Takes your keys in its own screens", body: "Your storage bucket and your model key. You type them into the app, never into a chat." },
  { icon: Play, title: "Starts takewon", body: "It downloads the programs, about 9 GB the first time, and sets up the backend." },
  { icon: LayoutDashboard, title: "Opens the dashboard", body: "Create the first account, which is yours, and name your team." },
  { icon: SunMedium, title: "Keeps it running", body: "It keeps the computer awake, opens when you sign in and backs up once a day." },
];

const WAYS = [
  { id: "app", label: "Desktop app", short: "App", icon: Monitor },
  { id: "server", label: "A server you own", short: "Server", icon: Server },
  { id: "agent", label: "Your AI agent", short: "AI agent", icon: Bot },
] as const;

const trigger =
  "h-10 flex-none gap-2 rounded-full px-4 text-[15px] font-semibold text-[var(--soft)] data-[state=active]:bg-white data-[state=active]:text-[var(--ink)] data-[state=active]:shadow-[0_1px_2px_rgb(11_11_18/0.08)] max-sm:px-3 max-sm:text-sm";
/** The pills on top, as on AI Apps: white with a thin ring, ink when chosen. */
const pill =
  "h-auto flex-none gap-2 rounded-full bg-white px-4 py-2 text-[15px] font-semibold text-[var(--soft)] shadow-[0_0_0_1px_rgba(11,11,18,.1)] data-[state=active]:bg-[var(--ink)] data-[state=active]:text-white data-[state=active]:shadow-none max-sm:px-3 max-sm:py-1.5 max-sm:text-[13px]";
const card = "rounded-2xl bg-white shadow-[0_0_0_1px_rgba(11,11,18,.06),0_1px_2px_rgba(11,11,18,.04),0_16px_40px_-16px_rgba(11,11,18,.16)]";
/** Each way: its picture first, then its words and guide link, centred, and the panel ends where the link ends. */
const panel = "mx-auto flex w-full max-w-[880px] flex-col gap-8";
const side = "mx-auto flex max-w-[62ch] flex-col items-center gap-4 text-center";
const h3 = "font-[family-name:var(--display)] text-[clamp(1.5rem,2.4vw,2rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[var(--ink)]";
const p = "text-[17px] leading-[1.55] text-[var(--soft)]";
const more = "w-fit font-semibold text-[var(--accent-ink)] underline underline-offset-4";

/** A prompt as it reads on screen: the guide's hard line breaks inside a sentence become spaces. Copying keeps the original. */
export function reflow(prompt: string) {
  return prompt.replace(/(?<!\n)\n {2}(?!gh )/g, " ").replace(/(?<!\n)\n(?![\n-]| {2})/g, " ");
}

/** The server commands, typed out once when they scroll into view, or shown at once for anyone who turned motion off. */
function ServerTerminal() {
  const still = useReducedMotion();
  const box = "max-h-none max-w-none rounded-2xl border-0 bg-[var(--ink)] text-white [&>div]:border-white/10 [&_pre]:whitespace-pre-wrap [&_pre]:break-all";
  const lines = SERVER_COMMANDS.flatMap((c) => [
    { kind: "say" as const, text: `# ${c.say}` },
    { kind: "run" as const, text: `$ ${c.run}` },
  ]);
  if (still)
    return (
      <Terminal className={box} sequence={false}>
        {lines.map((l) => (
          <span key={l.text} className={l.kind === "say" ? "font-mono text-[13px] text-white/50" : "font-mono text-[13px]"}>
            {l.text}
          </span>
        ))}
      </Terminal>
    );
  return (
    <Terminal className={box}>
      {lines.map((l) =>
        <TypingAnimation key={l.text} className={l.kind === "say" ? "font-mono text-[13px] text-white/50" : "font-mono text-[13px]"} duration={l.kind === "say" ? 8 : 16}>
          {l.text}
        </TypingAnimation>,
      )}
    </Terminal>
  );
}

/** The three ways to install, one tab each, the way the install guides split them. */
export function InstallWays() {
  return (
    <Tabs defaultValue="app" className="gap-8">
      <TabsList aria-label="Ways to install" className="h-auto w-full flex-wrap justify-center gap-2 bg-transparent p-0 group-data-[orientation=horizontal]/tabs:h-auto">
        {WAYS.map((w) => (
          <TabsTrigger key={w.id} value={w.id} className={pill} aria-label={w.label}>
            <w.icon size={17} aria-hidden="true" className="max-sm:hidden" />
            <span className="max-sm:hidden">{w.label}</span>
            <span className="sm:hidden" aria-hidden="true">
              {w.short}
            </span>
          </TabsTrigger>
        ))}
      </TabsList>

      <TabsContent value="app" className={panel}>
        <ol className={`m-0 grid list-none px-5 py-2 sm:px-6 ${card}`} aria-label="What the desktop app does">
          {APP_STEPS.map((s, i) => (
            <li key={s.title} className={`flex items-start gap-4 py-4 ${i ? "border-t border-[var(--line)]" : ""}`}>
              <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]" aria-hidden="true">
                <s.icon size={20} strokeWidth={1.75} />
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="text-[16px] font-semibold text-[var(--ink)]">{s.title}</span>
                <span className="text-[15px] leading-[1.5] text-[var(--soft)]">{s.body}</span>
              </span>
            </li>
          ))}
        </ol>
        <div className={side}>
          <h3 className={h3}>The app sets it up and keeps it running</h3>
          <p className={p}>
            Install the desktop app, choose Run one on this computer, and it does the rest. Automations run while the computer is on and awake, even
            when nobody is signed in, so a computer that stays on, such as a Mac Mini, suits it best.
          </p>
          <Link className={more} href="/docs/self-hosting/install">
            Read the install guide
          </Link>
        </div>
      </TabsContent>

      <TabsContent value="server" className={panel}>
        <div>
          <ServerTerminal />
        </div>
        <div className={side}>
          <h3 className={h3}>Keep automations running while your computer is off</h3>
          <p className={p}>Rent any Linux server, Intel, AMD or ARM. Every program comes ready made, so the server needs only Docker.</p>
          <ul className="m-0 grid list-none gap-1.5 p-0 text-[16px] text-[var(--ink)]">
            <li>Docker Engine with the Compose plugin, started at boot</li>
            <li>HTTPS in front: a Cloudflare Tunnel, Coolify, Caddy, Traefik or nginx</li>
            <li>A domain where you can add DNS records</li>
          </ul>
          <Link className={more} href="/docs/self-hosting/install-server">
            Read the server guide
          </Link>
        </div>
      </TabsContent>

      <TabsContent value="agent" className={panel}>
        <Snippet defaultValue="computer" className={`border-0 p-1.5 ${card}`}>
          <SnippetHeader className="border-0 bg-transparent p-1">
            <SnippetTabsList className="h-9 rounded-full bg-transparent p-0">
              <SnippetTabsTrigger value="computer" className={trigger + " h-9"}>
                Your computer
              </SnippetTabsTrigger>
              <SnippetTabsTrigger value="server" className={trigger + " h-9"}>
                A server
              </SnippetTabsTrigger>
            </SnippetTabsList>
          </SnippetHeader>
          {[
            ["computer", PROMPT_COMPUTER],
            ["server", PROMPT_SERVER],
          ].map(([id, prompt]) => (
            <SnippetTabsContent key={id} value={id} className="relative rounded-xl bg-white p-0">
              <span className="block whitespace-pre-wrap break-words p-4 pr-14 font-mono text-[12.5px] leading-[1.6] text-[var(--ink)] sm:p-5 sm:pr-16">{reflow(prompt)}</span>
              <SnippetCopyButton
                value={prompt}
                aria-label="Copy the prompt"
                className="absolute top-2.5 right-2.5 size-9 rounded-full bg-[var(--panel)] text-[var(--ink)] opacity-100 hover:bg-[var(--panel-2)]"
              />
            </SnippetTabsContent>
          ))}
        </Snippet>
        <div className={side}>
          <h3 className={h3}>Paste one prompt into your coding agent</h3>
          <p className={p}>
            An agent that can run terminal commands, such as Claude Code or Cursor, follows the install guide step by step and checks each one. It asks
            you to type every key yourself.
          </p>
          <span className="flex items-center gap-4" aria-label="Works with">
            <span className="flex items-center gap-2 text-[15px] font-semibold text-[var(--ink)] [&_svg]:size-6">
              <BrandIcon icon={siClaude} />
              Claude Code
            </span>
            <span className="flex items-center gap-2 text-[15px] font-semibold text-[var(--ink)] [&_svg]:size-6">
              <BrandIcon icon={siCursor} mono />
              Cursor
            </span>
          </span>
          <Link className={more} href="/docs/self-hosting/install-with-ai">
            Read the agent guide
          </Link>
        </div>
      </TabsContent>
    </Tabs>
  );
}
