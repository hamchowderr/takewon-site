"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * A short screen recording of the app inside a bento card: muted, looping, playing only while
 * the card is on screen, faded at the bottom so the card's words sit below it. With reduced
 * motion it stays on its first frame. The recording fills the card's width; `focus` picks which
 * height of the frame stays in view (0 top, 100 bottom).
 */
export function CardClip({ name, label, focus = 50 }: { name: string; label: string; focus?: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (reduce) {
      v.pause();
      return;
    }
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play()?.catch(() => {}) : v.pause()), { threshold: 0.3 });
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);

  return (
    <div className="relative h-[230px] overflow-hidden [mask-image:linear-gradient(to_bottom,#000_75%,transparent)]">
      <video
        ref={ref}
        src={`/media/features/${name}.mp4`}
        poster={`/media/features/${name}.jpg`}
        aria-label={label}
        muted
        loop
        playsInline
        preload="metadata"
        width={1600}
        height={1000}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: `50% ${focus}%` }}
      />
    </div>
  );
}
