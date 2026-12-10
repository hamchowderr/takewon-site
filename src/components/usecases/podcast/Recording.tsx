"use client";

import { useInView } from "motion/react";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * A screen recording of the app, made on the podcast episode: plays muted while it is on screen
 * and pauses when it leaves. With reduced motion it stays on its first frame, with controls.
 */
export function Recording({ name, label }: { name: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const seen = useInView(ref, { amount: 0.5 });
  const reduce = useReducedMotion();
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (seen && !reduce) void v.play()?.catch(() => {});
    else v.pause();
  }, [seen, reduce]);
  return (
    <figure className="overflow-hidden rounded-2xl bg-white shadow-[0_0_0_1px_rgba(11,11,18,.06),0_1px_2px_rgba(11,11,18,.04),0_24px_60px_-24px_rgba(11,11,18,.18)]">
      <video
        ref={ref}
        src={`/media/podcasts/${name}.mp4`}
        poster={`/media/podcasts/${name}.jpg`}
        aria-label={label}
        muted
        loop
        playsInline
        controls={reduce}
        preload="metadata"
        width={1600}
        height={1000}
        className="block aspect-[16/10] h-auto w-full"
      />
    </figure>
  );
}
