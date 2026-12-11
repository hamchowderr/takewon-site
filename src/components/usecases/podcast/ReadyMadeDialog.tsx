"use client";

import { PlayIcon, ZapIcon } from "lucide-react";
import Link from "next/link";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { MEDIA, READY_MADES } from "./podcast-data";

/** `aspect` is the file's own shape, so a vertical clip or a 4:5 slide shows whole and fills its space. */
export type ReadyMadeArt = { video: string; poster: string; alt: string; aspect?: string };

/**
 * One ready-made opened up: what starts it, its steps in order as the automation runs them, and
 * what it made from episode 8, playing beside them.
 */
export function ReadyMadeDialog({
  index,
  art,
  onClose,
}: {
  index: number | null;
  art: Record<string, ReadyMadeArt>;
  onClose: () => void;
}) {
  const r = index === null ? null : READY_MADES[index];
  const a = r ? art[r.name] : null;
  return (
    <Dialog open={r !== null} onOpenChange={(open) => {
        if (!open) onClose();
      }}>
      <DialogContent className="max-h-[calc(100svh-2rem)] gap-0 overflow-y-auto rounded-2xl p-0! sm:max-w-[960px]">
        {r && a ? (
          <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
            <div className="flex flex-col p-6 sm:p-8">
              <p className="font-mono text-[12px] text-[var(--mute)]">Ready-made automation</p>
              <DialogTitle className="mt-2 font-display text-[26px] leading-[1.1] font-semibold tracking-[-0.03em] text-[var(--ink)]">{r.name}</DialogTitle>
              <DialogDescription className="mt-3 text-[15px] leading-relaxed text-[var(--soft)]">{r.body}</DialogDescription>
              <ol className="mt-7 flex flex-col" aria-label="How it runs">
                <li className="flex items-start gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--accent)] text-white">
                    <ZapIcon aria-hidden="true" className="size-4" />
                  </span>
                  <span className="pt-1">
                    <span className="block font-mono text-[11.5px] text-[var(--mute)]">Starts when</span>
                    <span className="block text-[15px] text-[var(--ink)]">{r.when}</span>
                  </span>
                </li>
                {r.steps.map((s, i) => (
                  <li key={s} className="relative flex items-start gap-3 pt-5 before:absolute before:top-0 before:left-4 before:h-5 before:w-px before:bg-[var(--line)]">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full font-mono text-[12px] text-[var(--ink)] shadow-[inset_0_0_0_1px_var(--line)]">{i + 1}</span>
                    <span className="pt-1.5 text-[15px] text-[var(--ink)]">{s}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <DialogClose asChild>
                  <Link className="btn primary" href="#early">
                    Join the Beta
                  </Link>
                </DialogClose>
                <span className="text-[13px] text-[var(--mute)]">Add it in one click, then open any step to change it.</span>
              </div>
            </div>
            <figure className="flex flex-col px-6 pb-6 sm:px-8 sm:pb-8 md:pt-14 md:pl-0">
              <video
                key={a.video}
                className="mx-auto max-h-[min(60svh,520px)] w-auto max-w-full rounded-xl bg-[var(--ink)] object-contain"
                style={{ aspectRatio: a.aspect ?? "16 / 9" }}
                src={`${MEDIA}/${a.video}.mp4`}
                poster={`${MEDIA}/${a.poster}.jpg`}
                aria-label={a.alt}
                autoPlay
                muted
                loop
                playsInline
              />
              <figcaption className="mt-3 flex items-center justify-center gap-2 text-[13px] text-[var(--mute)]">
                <PlayIcon aria-hidden="true" className="size-3.5" />
                What it made from episode 8
              </figcaption>
            </figure>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
