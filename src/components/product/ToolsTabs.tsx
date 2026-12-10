"use client";

import { BookOpen, Hammer, MessageSquareText, Play, Search } from "lucide-react";
import type { ReactNode } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { slug } from "@/lib/slug";
import { MCP_TOOLS } from "@/lib/mcp-tools";

const ICON: Record<string, ReactNode> = {
  "Look things up": <Search />,
  "Make and change": <Hammer />,
  "Run and review": <Play />,
  Storyboards: <BookOpen />,
  "Carousels and help": <MessageSquareText />,
};

/**
 * Every tool the AI app gets, one group at a time, laid out like a panel in an app: the groups down the
 * side with how many tools each has, and the chosen group's tools with what each does.
 */
export function ToolsTabs() {
  return (
    <Tabs
      defaultValue={slug(MCP_TOOLS[0]!.group)}
      orientation="vertical"
      className="mx-auto mt-12 w-full max-w-[1040px] flex-col gap-0 overflow-hidden rounded-2xl bg-white shadow-[0_0_0_1px_rgba(11,11,18,.06),0_1px_2px_rgba(11,11,18,.04),0_24px_60px_-24px_rgba(11,11,18,.18)] md:flex-row"
    >
      <TabsList
        aria-label="Tool groups"
        className="h-auto w-full flex-row flex-wrap items-stretch justify-start gap-1 rounded-none border-b border-[var(--line)] bg-transparent p-3 md:w-[280px] md:shrink-0 md:flex-col md:flex-nowrap md:border-r md:border-b-0 md:p-4 group-data-[orientation=vertical]/tabs:h-auto"
      >
        {MCP_TOOLS.map((t) => (
          <TabsTrigger
            key={t.group}
            value={slug(t.group)}
            className="h-auto flex-none cursor-pointer justify-start gap-3 rounded-xl px-3 py-2.5 text-left text-[15px] font-semibold text-[var(--soft)] hover:text-[var(--ink)] data-[state=active]:bg-[var(--accent-soft)] data-[state=active]:text-[var(--accent-ink)] data-[state=active]:shadow-none md:w-full [&_svg]:size-[18px]"
          >
            <span className="flex" aria-hidden="true">
              {ICON[t.group]}
            </span>
            <span className="flex-1">{t.group}</span>
            <span className="hidden text-[13px] font-normal text-[var(--mute)] md:inline" aria-hidden="true">
              {t.items.length}
            </span>
          </TabsTrigger>
        ))}
      </TabsList>
      {MCP_TOOLS.map((t) => (
        <TabsContent key={t.group} value={slug(t.group)} className="min-h-[360px] p-6 data-[state=inactive]:hidden md:p-8">
          <h3 className="font-display text-[1.25rem] text-[var(--ink)]">{t.group}</h3>
          <ul aria-label={t.group} className="mt-5 grid gap-x-8 sm:grid-cols-2">
            {t.items.map(([name, what]) => (
              <li key={name} className="border-t border-[var(--line)] py-4">
                <p className="text-[15px] font-semibold text-[var(--ink)]">{name}</p>
                <p className="mt-1 text-[14px] leading-snug text-[var(--soft)]">{what}</p>
              </li>
            ))}
          </ul>
        </TabsContent>
      ))}
    </Tabs>
  );
}
