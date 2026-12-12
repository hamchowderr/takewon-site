"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Video } from "./Player";
import type { TranscriptLine } from "./types";

/** A short part of the recording with the transcript takewon wrote for it: the line being said lights up, and any line jumps the video there. */
export function TranscriptPlayer({ lines, src, poster, label, listLabel, caption }: { lines: TranscriptLine[]; src: string; poster: string; label: string; listLabel: string; caption: string }) {
  const box = React.useRef<HTMLDivElement>(null);
  const [now, setNow] = React.useState(0);
  const line = lines.findLastIndex((l) => l.t <= now);
  // Times past an hour ("1:01:16") need a wider column.
  const cols = lines.some((l) => l.at.length > 5) ? "grid-cols-[4.25rem_1fr]" : "grid-cols-[3rem_1fr]";

  const seek = (t: number) => {
    const video = box.current?.querySelector("video");
    if (!video) return;
    video.currentTime = t;
    setNow(t);
    void video.play().catch(() => {});
  };

  return (
    <figure className="flex flex-col gap-4">
      {/* Media events don't bubble, but they do pass through the capture phase. */}
      <div ref={box} onTimeUpdateCapture={(e) => setNow((e.target as HTMLVideoElement).currentTime)} onSeekedCapture={(e) => setNow((e.target as HTMLVideoElement).currentTime)}>
        <Video src={src} poster={poster} label={label} />
      </div>
      <ol className="flex flex-col gap-1 rounded-xl bg-white p-2 shadow-[0_0_0_1px_var(--line)]" aria-label={listLabel}>
        {lines.map((l, i) => (
          <li key={l.at}>
            <button
              type="button"
              onClick={() => seek(l.t)}
              aria-current={i === line ? "true" : undefined}
              className={cn(
                cols,
                "grid w-full cursor-pointer gap-3 rounded-lg px-3 py-2 text-left text-[15px] leading-relaxed transition-colors duration-200",
                "hover:bg-[var(--panel)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-hidden",
                i === line ? "bg-[color-mix(in_oklab,var(--accent)_9%,white)] text-[var(--ink)]" : "text-[var(--soft)]",
              )}
            >
              <span className={cn("pt-0.5 font-mono text-[13px] tabular-nums", i === line ? "text-[var(--accent-ink)]" : "text-[var(--mute)]")}>{l.at}</span>
              <span>{l.text}</span>
            </button>
          </li>
        ))}
      </ol>
      <figcaption className="text-[13px] text-[var(--mute)]">{caption}</figcaption>
    </figure>
  );
}
