"use client";

import { useInView } from "motion/react";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

type LoopProps = {
  src: string;
  poster: string;
  label: string;
  width: number;
  height: number;
  className?: string;
  /** Plays only while true as well as on screen, such as the step that is open. */
  active?: boolean;
};

/**
 * Real footage that plays muted while it is on screen and pauses when it leaves. With reduced
 * motion it stays on its first frame, with controls, so nothing moves by itself.
 */
export function Loop({ src, poster, label, width, height, className, active = true }: LoopProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const seen = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (seen && active && !reduce) void v.play()?.catch(() => {});
    else v.pause();
  }, [seen, active, reduce]);
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={label}
      muted
      loop
      playsInline
      controls={reduce}
      preload="metadata"
      width={width}
      height={height}
      className={className}
    />
  );
}

/** A screen recording of the app, made on the page's recording. `media` is the page's folder. */
export function Recording({ name, label, active, media = "/media/podcasts" }: { name: string; label: string; active?: boolean; media?: string }) {
  return (
    <Loop
      src={`${media}/${name}.mp4`}
      poster={`${media}/${name}.jpg`}
      label={label}
      width={1600}
      height={1000}
      active={active}
      className="block size-full object-cover object-top"
    />
  );
}
