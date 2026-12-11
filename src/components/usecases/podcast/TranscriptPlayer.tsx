"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Video } from "./Player";
import { MEDIA, TRANSCRIPT } from "./podcast-data";

/** Twenty seconds of the episode with the transcript takewon wrote for it: the line being said lights up, and any line jumps the video there. */
export function TranscriptPlayer() {
  const box = React.useRef<HTMLDivElement>(null);
  const [now, setNow] = React.useState(0);
  const line = TRANSCRIPT.findLastIndex((l) => l.t <= now);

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
        <Video src={`${MEDIA}/transcript-clip.mp4`} poster={`${MEDIA}/transcript-clip.jpg`} label="Twenty seconds of the episode, the host then the guest talking" />
      </div>
      <ol className="flex flex-col gap-1 rounded-xl bg-white p-2 shadow-[0_0_0_1px_var(--line)]" aria-label="The transcript of those twenty seconds">
        {TRANSCRIPT.map((l, i) => (
          <li key={l.at}>
            <button
              type="button"
              onClick={() => seek(l.t)}
              aria-current={i === line ? "true" : undefined}
              className={cn(
                "grid w-full cursor-pointer grid-cols-[3rem_1fr] gap-3 rounded-lg px-3 py-2 text-left text-[15px] leading-relaxed transition-colors duration-200",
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
      <figcaption className="text-[13px] text-[var(--mute)]">The lines as takewon wrote them, timed to the episode. Play it, or pick a line to jump there.</figcaption>
    </figure>
  );
}
