"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Video } from "./Player";

/**
 * A tall clip in a grid of small tiles: the tile is the clip's first frame with one play button,
 * so no control bar sits over its burned-in captions. Playing opens the clip large, with sound,
 * and the controls in a strip under the picture.
 */
export function ClipTile({ src, poster, label, title }: { src: string; poster: string; label: string; title: string }) {
  return (
    <Dialog>
      <DialogTrigger
        aria-label={`Play ${title}`}
        data-clip-src={src}
        className="group relative block aspect-[9/16] w-full cursor-pointer overflow-hidden rounded-xl bg-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
      >
        <Image src={poster} alt="" fill sizes="(min-width: 640px) 160px, 45vw" className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transition-none" />
        <span aria-hidden="true" className="absolute top-1/2 left-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[rgb(11_11_18/0.62)] text-white ring-1 ring-white/25 backdrop-blur-sm transition-transform duration-200 group-hover:scale-110 motion-reduce:transition-none">
          <Play className="size-[18px] translate-x-px fill-current" />
        </span>
      </DialogTrigger>
      <DialogContent className="w-[min(400px,calc(100vw-32px),calc((100dvh-140px)*0.5625+24px))] max-w-none gap-3 border-0 bg-[var(--ink)] p-3 text-white sm:max-w-none">
        <DialogTitle className="px-1 pt-1 text-[15px] font-semibold">{title}</DialogTitle>
        <DialogDescription className="sr-only">{label}</DialogDescription>
        <Video tall controlsUnder autoPlay src={src} poster={poster} label={label} />
      </DialogContent>
    </Dialog>
  );
}
