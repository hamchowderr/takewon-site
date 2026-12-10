"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { slug } from "@/lib/slug";

export type Need = { name: string; description: string; href: string; cta: string; icon: ReactNode; scene: ReactNode };

/**
 * What it needs, the AI Apps way: a row of pills on top and one white panel under them that holds the chosen
 * need's picture, its words and its guide link, and ends where they end.
 */
export function NeedsTabs({ items }: { items: Need[] }) {
  const [current, setCurrent] = useState(slug(items[0]!.name));
  return (
    <Tabs value={current} onValueChange={setCurrent} className="mx-auto mt-10 max-w-[880px] gap-6">
      <TabsList aria-label="What it needs" className="h-auto w-full flex-wrap justify-center gap-2 bg-transparent p-0 group-data-[orientation=horizontal]/tabs:h-auto">
        {items.map((it) => (
          <TabsTrigger
            key={it.name}
            value={slug(it.name)}
            className="h-auto flex-none gap-2 rounded-full bg-white px-4 py-2 text-[15px] font-semibold text-[var(--soft)] shadow-[0_0_0_1px_rgba(11,11,18,.1)] data-[state=active]:bg-[var(--ink)] data-[state=active]:text-white data-[state=active]:shadow-none max-sm:px-3 max-sm:py-1.5 max-sm:text-[13px] [&_svg]:size-4 max-sm:[&_svg]:hidden"
          >
            {it.icon}
            {it.name}
          </TabsTrigger>
        ))}
      </TabsList>
      {items.map((it) => (
        <TabsContent
          key={it.name}
          value={slug(it.name)}
          forceMount
          className="rounded-2xl bg-white px-5 py-8 text-center shadow-[0_0_0_1px_rgba(11,11,18,.06),0_1px_2px_rgba(11,11,18,.04),0_16px_40px_-16px_rgba(11,11,18,.16)] data-[state=inactive]:hidden sm:px-10"
        >
          <div className="flex justify-center text-left">{it.scene}</div>
          <p className="mx-auto mt-7 max-w-[52ch] text-[17px] leading-relaxed text-pretty text-[var(--soft)]">{it.description}</p>
          <Link className="mt-3 inline-flex items-center gap-1.5 font-semibold text-[var(--accent-ink)] underline underline-offset-4" href={it.href}>
            {it.cta}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </TabsContent>
      ))}
    </Tabs>
  );
}
