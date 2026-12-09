"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export type HowStep = { id: string; title: string; body: string; shot: string; alt: string; h: number; href: string; cta: string };

/**
 * One recording's path through takewon as shadcn Tabs: the numbered steps on the left, the app's
 * own screen for the picked step on the right (stacked under the list on a phone).
 */
export function HowSteps({ steps }: { steps: HowStep[] }) {
  return (
    <Tabs defaultValue={steps[0].id} orientation="vertical" className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:gap-10">
      <TabsList aria-label="The steps" className="h-fit w-full flex-col items-stretch gap-1 bg-transparent p-0">
        {steps.map((s, i) => (
          <TabsTrigger
            key={s.id}
            value={s.id}
            className="h-auto w-full flex-col items-start justify-start gap-1 rounded-xl px-4 py-3 text-left whitespace-normal text-[var(--soft)] data-[state=active]:bg-white data-[state=active]:text-[var(--ink)] data-[state=active]:shadow-[0_0_0_1px_rgba(0,0,0,.05),0_4px_12px_rgba(0,0,0,.05)]"
          >
            <span className="flex items-center gap-3 font-display text-[1.05rem]">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[13px] font-semibold text-[var(--accent-ink)]">{i + 1}</span>
              {s.title}
            </span>
          </TabsTrigger>
        ))}
      </TabsList>
      {steps.map((s) => (
        <TabsContent key={s.id} value={s.id} className="mt-0 flex flex-col gap-4">
          <div className="overflow-hidden rounded-2xl bg-white p-3 shadow-[0_0_0_1px_rgba(0,0,0,.05),0_12px_32px_rgba(0,0,0,.06)]">
            <Image src={`/docs/${s.shot}.webp`} alt={s.alt} width={1600} height={s.h} sizes="(max-width: 1024px) 100vw, 760px" className="h-auto w-full rounded-lg" />
          </div>
          <p className="max-w-[62ch] text-[16px] leading-relaxed text-pretty text-[var(--soft)]">{s.body}</p>
          <Link href={s.href} className="inline-flex w-fit items-center gap-1.5 text-[15px] font-medium text-[var(--accent-ink)]">
            {s.cta}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </TabsContent>
      ))}
    </Tabs>
  );
}
