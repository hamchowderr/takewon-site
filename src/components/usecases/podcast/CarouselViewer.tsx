"use client";

import Image from "next/image";
import * as React from "react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { CAROUSEL_SLIDES, MEDIA } from "./podcast-data";

const STEP_MS = 2600;

/** All seven slides of the episode's carousel: one large, the rest in a row to pick from. Steps on by itself until someone picks one. */
export function CarouselViewer() {
  const [at, setAt] = React.useState(0);
  const [picked, setPicked] = React.useState(false);
  const reduce = useReducedMotion();
  const n = CAROUSEL_SLIDES.length;

  React.useEffect(() => {
    if (picked || reduce) return;
    const id = window.setInterval(() => setAt((i) => (i + 1) % n), STEP_MS);
    return () => window.clearInterval(id);
  }, [picked, reduce, n]);

  const pick = (i: number) => {
    setPicked(true);
    setAt(i);
  };

  return (
    <figure className="flex flex-col items-center gap-4">
      <div className="relative aspect-[4/5] w-full max-w-[340px] overflow-hidden rounded-xl shadow-[0_18px_40px_-24px_rgb(11_11_18/.45)]">
        {CAROUSEL_SLIDES.map((title, i) => (
          <Image
            key={title}
            src={`${MEDIA}/carousel-${i + 1}.jpg`}
            alt={i === at ? `Slide ${i + 1} of ${n}: ${title}` : ""}
            aria-hidden={i !== at}
            width={720}
            height={900}
            sizes="340px"
            className={cn(
              "absolute inset-0 size-full object-cover transition-[opacity,translate] duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none",
              i === at ? "translate-x-0 opacity-100" : i < at ? "-translate-x-6 opacity-0" : "translate-x-6 opacity-0",
            )}
          />
        ))}
      </div>
      <div className="grid w-full grid-cols-7 gap-1.5 sm:gap-2" role="group" aria-label="Pick a slide">
        {CAROUSEL_SLIDES.map((title, i) => (
          <button
            key={title}
            type="button"
            aria-label={`Slide ${i + 1}: ${title}`}
            aria-pressed={i === at}
            onClick={() => pick(i)}
            className="cursor-pointer overflow-hidden rounded-md opacity-55 ring-[var(--accent)] transition-opacity duration-200 hover:opacity-90 focus-visible:ring-2 focus-visible:outline-hidden aria-pressed:opacity-100 aria-pressed:ring-2"
          >
            <Image src={`${MEDIA}/carousel-${i + 1}.jpg`} alt="" width={720} height={900} sizes="80px" className="block aspect-[4/5] h-auto w-full object-cover" />
          </button>
        ))}
      </div>
      <figcaption className="text-[13px] text-[var(--mute)]">
        All {n} slides, {at + 1} of {n} showing
      </figcaption>
    </figure>
  );
}
