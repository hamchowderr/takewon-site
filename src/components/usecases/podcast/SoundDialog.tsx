"use client";

import { Volume2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Video } from "./Player";
import { MEDIA } from "./podcast-data";

/** Opens the hero's clip with its sound and the player's controls, over the page. */
export function SoundDialog() {
  return (
    <Dialog>
      <DialogTrigger className="btn sm hb-va1-light">
        <Volume2 aria-hidden="true" className="size-4" />
        Watch with Sound
      </DialogTrigger>
      <DialogContent className="max-w-[min(960px,calc(100vw-32px))] gap-4 border-0 bg-[var(--ink)] p-3 text-white sm:max-w-[min(960px,calc(100vw-32px))] sm:p-4">
        <DialogTitle className="px-1 pt-1 text-[15px] font-semibold">What&rsquo;s Appening, episode 8, from 21:47</DialogTitle>
        <DialogDescription className="sr-only">The 49 seconds of the episode the page opens on, with sound.</DialogDescription>
        <Video src={`${MEDIA}/episode-clip.mp4`} poster={`${MEDIA}/episode-clip.jpg`} label="What's Appening episode 8 from 21:47: the host and guest talk about starting with APIs" />
      </DialogContent>
    </Dialog>
  );
}
