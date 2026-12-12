"use client";

import { useState } from "react";
import { ShowcaseCursorPreview } from "@/components/hyperblur/showcase-cursor-preview";
import { type ReadyMadeArt, ReadyMadeDialog } from "./ReadyMadeDialog";
import type { ReadyMade } from "./types";

/** A ready-made's output: a muted loop that plays only while its row is pointed at. */
function ReadyArt({ media, art }: { media: string; art: ReadyMadeArt }) {
  return <video src={`${media}/${art.video}.mp4`} poster={`${media}/${art.poster}.jpg`} aria-label={art.alt} muted loop playsInline preload="none" />;
}

/**
 * The page's ready-mades: point at one to see what it made from the page's recording (`art`, by
 * name), click to open it. `madeFrom` names the recording, as in "What it made from episode 8".
 */
export function ReadyMades({ media, items, art, madeFrom }: { media: string; items: ReadyMade[]; art: Record<string, ReadyMadeArt>; madeFrom: string }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <ShowcaseCursorPreview
        className="mt-12"
        onOpen={setOpen}
        items={items.map((r) => ({
          name: r.name,
          line: r.steps.join(" · "),
          meta: `${r.steps.length} ${r.steps.length === 1 ? "step" : "steps"}`,
          art: <ReadyArt media={media} art={art[r.name]!} />,
        }))}
      />
      <ReadyMadeDialog index={open} items={items} art={art} media={media} madeFrom={madeFrom} onClose={() => setOpen(null)} />
    </>
  );
}
