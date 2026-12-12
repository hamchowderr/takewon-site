"use client";

import { Volume2 } from "lucide-react";
import type { ReactNode } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Video } from "./Player";

/** Opens the hero's clip with its sound and the player's controls, over the page. */
export function SoundDialog({ title, description, src, poster, label }: { title: ReactNode; description: string; src: string; poster: string; label: string }) {
  return (
    <Dialog>
      <DialogTrigger className="btn sm hb-va1-light">
        <Volume2 aria-hidden="true" className="size-4" />
        Watch with Sound
      </DialogTrigger>
      <DialogContent className="max-w-[min(960px,calc(100vw-32px))] gap-4 border-0 bg-[var(--ink)] p-3 text-white sm:max-w-[min(960px,calc(100vw-32px))] sm:p-4">
        <DialogTitle className="px-1 pt-1 text-[15px] font-semibold">{title}</DialogTitle>
        <DialogDescription className="sr-only">{description}</DialogDescription>
        <Video src={src} poster={poster} label={label} />
      </DialogContent>
    </Dialog>
  );
}
