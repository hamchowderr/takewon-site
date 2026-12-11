"use client";

import { useState } from "react";
import { ShowcaseCursorPreview } from "@/components/hyperblur/showcase-cursor-preview";
import { MEDIA, READY_MADES } from "./podcast-data";
import { type ReadyMadeArt, ReadyMadeDialog } from "./ReadyMadeDialog";

/** The real output each ready-made made from episode 8, playing as you point at it. */
export const READY_ART: Record<string, ReadyMadeArt> = {
  "Podcast Package": { video: "finished-episode", poster: "finished-episode", alt: "The finished episode opening on the show's intro" },
  "Podcast Master And Transcript": { video: "episode-clip", poster: "episode-clip", alt: "The host and guest on the episode's call" },
  "Clips That Follow The Speaker": { video: "speaker-clip", poster: "speaker-clip", alt: "A vertical clip holding on the person talking", aspect: "9 / 16" },
  "Teasers In Three Lengths": { video: "teaser-15", poster: "teaser-15", alt: "The 15 second captioned teaser" },
  "Episode To Audio And Transcript": { video: "transcript-clip", poster: "transcript-clip", alt: "The host and guest talking, the part the transcript lines come from" },
  "Episode Video For YouTube": { video: "youtube-episode", poster: "youtube-episode", alt: "Cover art with a moving sound wave" },
  "Carousel From A Video": { video: "carousel-slides", poster: "carousel-1", alt: "The episode's carousel, all 8 slides in turn", aspect: "4 / 5" },
  "Branded Thumbnails For Finished Videos": { video: "clear-thumbnails", poster: "clear-thumbnail-1", alt: "The episode's three thumbnails in turn" },
};

/** A ready-made's output: a muted loop that plays only while its row is pointed at. */
function ReadyArt({ name }: { name: string }) {
  const r = READY_ART[name]!;
  return <video src={`${MEDIA}/${r.video}.mp4`} poster={`${MEDIA}/${r.poster}.jpg`} aria-label={r.alt} muted loop playsInline preload="none" />;
}

/** The ready-mades for podcast teams: point at one to see what it made, click to open it. */
export function ReadyMades() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <ShowcaseCursorPreview
        className="mt-12"
        onOpen={setOpen}
        items={READY_MADES.map((r) => ({
          name: r.name,
          line: r.steps.join(" · "),
          meta: `${r.steps.length} ${r.steps.length === 1 ? "step" : "steps"}`,
          art: <ReadyArt name={r.name} />,
        }))}
      />
      <ReadyMadeDialog index={open} art={READY_ART} onClose={() => setOpen(null)} />
    </>
  );
}
