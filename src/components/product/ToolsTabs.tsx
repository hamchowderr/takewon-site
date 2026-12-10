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
 * Every tool the AI app gets, one group at a time: the groups as a row of pills, and below them the
 * chosen group's tools with what each does. The panel is as tall as its tools, with no empty space.
 */
export function ToolsTabs() {
  return (
    <Tabs defaultValue={slug(MCP_TOOLS[0]!.group)} className="mx-auto mt-10 w-full max-w-[1040px] gap-6">
      <TabsList aria-label="Tool groups" className="mx-auto h-auto flex-wrap justify-center gap-2 bg-transparent p-0 group-data-[orientation=horizontal]/tabs:h-auto">
        {MCP_TOOLS.map((t) => (
          <TabsTrigger
            key={t.group}
            value={slug(t.group)}
            className="h-auto flex-none cursor-pointer gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-[var(--soft)] shadow-[0_0_0_1px_var(--line)] transition-colors hover:text-[var(--ink)] data-[state=active]:bg-[var(--ink)] data-[state=active]:text-white data-[state=active]:shadow-none [&_svg]:size-4"
          >
            <span className="flex" aria-hidden="true">
              {ICON[t.group]}
            </span>
            {t.group}
            <span className="text-[13px] font-normal opacity-60" aria-hidden="true">
              {t.items.length}
            </span>
          </TabsTrigger>
        ))}
      </TabsList>
      {MCP_TOOLS.map((t) => (
        <TabsContent
          key={t.group}
          value={slug(t.group)}
          className="rounded-2xl bg-white px-6 py-2 shadow-[0_0_0_1px_rgba(11,11,18,.06),0_1px_2px_rgba(11,11,18,.04),0_24px_60px_-24px_rgba(11,11,18,.18)] data-[state=inactive]:hidden md:px-8"
        >
          <ul aria-label={t.group} className="grid gap-x-10 sm:grid-cols-2">
            {t.items.map(([name, what], i) => (
              <li key={name} className={`py-5 ${i >= 2 ? "border-t" : i === 1 ? "border-t sm:border-t-0" : ""} border-[var(--line)]`}>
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
