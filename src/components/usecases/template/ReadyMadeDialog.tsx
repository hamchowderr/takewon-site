"use client";

import { PlayIcon } from "lucide-react";
import Link from "next/link";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { AutomationFlow } from "./AutomationFlow";
import type { ReadyMade } from "./types";

/** `aspect` is the file's own shape, so a vertical clip or a 4:5 slide shows whole and fills its space. */
export type ReadyMadeArt = { video: string; poster: string; alt: string; aspect?: string };

/**
 * One ready-made opened up: what starts it, its steps in order as the automation runs them, and
 * what it made from the page's recording, playing beside them.
 */
export function ReadyMadeDialog({
  index,
  items,
  art,
  media,
  madeFrom,
  onClose,
}: {
  index: number | null;
  items: ReadyMade[];
  art: Record<string, ReadyMadeArt>;
  media: string;
  madeFrom: string;
  onClose: () => void;
}) {
  const r = index === null ? null : items[index];
  const a = r ? art[r.name] : null;
  return (
    <Dialog open={r !== null} onOpenChange={(open) => {
        if (!open) onClose();
      }}>
      <DialogContent className="max-h-[calc(100svh-2rem)] gap-0 overflow-y-auto rounded-2xl p-0! sm:max-w-[960px]">
        {r && a ? (
          <div className="flex flex-col gap-6 p-6 sm:p-8">
            <div className="pr-8">
              <DialogTitle className="font-display text-[26px] leading-[1.1] font-semibold tracking-[-0.03em] text-[var(--ink)]">{r.name}</DialogTitle>
              <DialogDescription className="mt-2 text-[15px] leading-relaxed text-[var(--soft)]">{r.body}</DialogDescription>
            </div>
            {/* The file is held to about the flow's height, so neither side leaves a gap */}
            <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] md:items-center">
              <AutomationFlow when={r.when} steps={r.steps} />
              <figure className="m-0 flex flex-col justify-center">
                <video
                  key={a.video}
                  className="mx-auto max-h-[min(56svh,440px)] w-auto max-w-full rounded-xl bg-[var(--ink)] object-contain"
                  style={{ aspectRatio: a.aspect ?? "16 / 9" }}
                  src={`${media}/${a.video}.mp4`}
                  poster={`${media}/${a.poster}.jpg`}
                  aria-label={a.alt}
                  autoPlay
                  muted
                  loop
                  playsInline
                />
                <figcaption className="mt-3 flex items-center justify-center gap-2 text-[13px] text-[var(--mute)]">
                  <PlayIcon aria-hidden="true" className="size-3.5" />
                  What it made from {madeFrom}
                </figcaption>
              </figure>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <DialogClose asChild>
                <Link className="btn primary" href="#early">
                  Join the Beta
                </Link>
              </DialogClose>
              <span className="text-[13px] text-[var(--mute)]">Add it in one click, then open any step to change it.</span>
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
