"use client";

import { Check, FileVideo } from "lucide-react";
import { useInView } from "motion/react";
import { useRef, type ReactNode } from "react";
import { Logo } from "@/components/brand/Logo";
import { ShapeArt, type Out, type Shape } from "@/components/sections/use-case-data";
import { useReducedMotion } from "@/lib/useReducedMotion";

const PANEL =
  "rounded-2xl bg-white shadow-[0_0_0_1px_rgba(11,11,18,.06),0_1px_2px_rgba(11,11,18,.04),0_24px_60px_-24px_rgba(11,11,18,.18)]";

/** True once the scene has been on screen; always true with reduced motion, so everything just shows. */
function useShown<T extends Element>() {
  const ref = useRef<T>(null);
  const seen = useInView(ref, { amount: 0.35, once: true });
  const reduce = useReducedMotion();
  return [ref, seen || reduce] as const;
}

/** One piece of a scene: in after the ones before it, once the scene is on screen. */
function Step({ on, i, gap = 260, children, className = "" }: { on: boolean; i: number; gap?: number; children: ReactNode; className?: string }) {
  return (
    <li
      className={`transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none ${on ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0"} ${className}`}
      style={{ transitionDelay: on ? `${i * gap}ms` : "0ms" }}
    >
      {children}
    </li>
  );
}

/** The real clips takewon cut from one interview, by the shape each output comes in. */
const CLIP: Partial<Record<Shape, { name: string; size: string }>> = {
  tall: { name: "tiktok", size: "h-[120px] w-[68px] sm:h-[160px] sm:w-[90px]" },
  square: { name: "instagram", size: "h-[120px] w-[96px] sm:h-[160px] sm:w-[128px]" },
  wide: { name: "linkedin", size: "h-[68px] w-[120px] sm:h-[90px] sm:w-[160px]" },
};

function Thumb({ shape, play }: { shape: Shape; play: boolean }) {
  const clip = CLIP[shape];
  if (clip)
    return (
      <video
        src={`/media/split/${clip.name}.mp4`}
        poster={`/media/split/${clip.name}.jpg`}
        aria-hidden="true"
        muted
        loop
        playsInline
        autoPlay={play}
        preload="metadata"
        className={`${clip.size} rounded-[10px] bg-[var(--ink)] object-cover shadow-[0_0_0_1px_rgba(11,11,18,.08)]`}
      />
    );
  return (
    <span
      aria-hidden="true"
      className={`flex size-[52px] items-center justify-center rounded-[12px] ${
        shape === "approve" ? "bg-[#e7f8ee] text-[#15803d]" : "bg-[var(--accent-soft)] text-[var(--accent)]"
      }`}
    >
      <ShapeArt shape={shape} />
    </span>
  );
}

/** One recording goes in at the top; what it becomes comes out under it, one after another. */
export function OneInManyOut({ input, outputs }: { input: string; outputs: Out[] }) {
  const [ref, on] = useShown<HTMLDivElement>();
  const reduce = useReducedMotion();
  return (
    <div ref={ref} className={`mx-auto mt-10 max-w-[960px] px-5 py-8 sm:px-8 ${PANEL}`}>
      <p className="mx-auto flex w-fit items-center gap-2.5 rounded-full bg-[var(--ink)] py-2 pr-4 pl-2 text-[15px] font-semibold text-white">
        <span className="flex size-7 items-center justify-center rounded-full bg-white/15" aria-hidden="true">
          <FileVideo size={15} />
        </span>
        <span className="sr-only">In: </span>
        {input}
      </p>
      {/* the line from the recording down to what it becomes */}
      <span aria-hidden="true" className="mx-auto mt-1 block h-6 w-px bg-[var(--line)]" />
      <ul aria-label="What comes out" className="grid grid-cols-2 gap-x-4 gap-y-7 border-t border-[var(--line)] pt-7 lg:grid-cols-4">
        {outputs.map((o, i) => (
          <Step key={o.label} on={on} i={i + 1} className="flex flex-col items-center gap-3 text-center">
            <span className="flex h-[120px] items-end sm:h-[160px]">
              <Thumb shape={o.shape} play={!reduce} />
            </span>
            <span className="max-w-[18ch] text-[15px] leading-snug font-semibold text-balance">{o.label}</span>
            {o.logos && (
              <span className="flex items-center gap-2 [&_img]:size-[18px] [&_svg]:size-[18px]">
                {o.logos.map((l) => (
                  <Logo key={l} name={l} />
                ))}
              </span>
            )}
          </Step>
        ))}
      </ul>
    </div>
  );
}

/** Three recordings, and the same steps done by hand for each one, ticked off one after another. */
export function WeekWithout({ chores }: { chores: string[] }) {
  const [ref, on] = useShown<HTMLDivElement>();
  const rows = ["This recording", "The next one", "The one after"];
  return (
    <div
      ref={ref}
      role="img"
      aria-label={`The same steps done by hand for every recording: ${chores.join(", ")}`}
      className={`mx-auto mt-10 max-w-[960px] overflow-hidden ${PANEL}`}
    >
      <ol aria-hidden="true">
        {rows.map((r, row) => (
          <li key={r} className="flex flex-col gap-3 border-t border-[var(--line)] px-5 py-4 first:border-t-0 sm:flex-row sm:items-center sm:gap-5 sm:px-6">
            <span className="flex w-[150px] shrink-0 items-center gap-2 text-[13px] font-semibold text-[var(--soft)]">
              <FileVideo size={15} />
              {r}
            </span>
            <ul className="flex flex-wrap gap-2">
              {chores.map((c, i) => (
                <Step key={c} on={on} i={row * chores.length + i} gap={180}>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg)] py-1.5 pr-3 pl-1.5 text-[13px] text-[var(--ink)] shadow-[0_0_0_1px_var(--line)]">
                    <span className="flex size-[18px] items-center justify-center rounded-full bg-[var(--ink)] text-white">
                      <Check size={11} strokeWidth={3} />
                    </span>
                    {c}
                  </span>
                </Step>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <p
        aria-hidden="true"
        className={`border-t border-[var(--line)] px-5 py-3 text-center text-[13px] text-[var(--mute)] transition-opacity duration-500 motion-reduce:transition-none sm:px-6 ${on ? "opacity-100" : "opacity-0"}`}
        style={{ transitionDelay: on ? `${rows.length * chores.length * 180}ms` : "0ms" }}
      >
        And again next week.
      </p>
    </div>
  );
}
