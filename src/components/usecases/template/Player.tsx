"use client";

import {
  VideoPlayer,
  VideoPlayerContent,
  VideoPlayerControlBar,
  VideoPlayerMuteButton,
  VideoPlayerPlayButton,
  VideoPlayerTimeRange,
} from "@/components/kibo-ui/video-player";
import { cn } from "@/lib/utils";

/** The site's colours on the Kibo UI player (media-chrome), instead of its shadcn defaults. */
const LOOK = {
  "--media-primary-color": "#ffffff",
  "--media-secondary-color": "rgb(11 11 18 / 0.72)",
  "--media-text-color": "#ffffff",
  "--media-control-hover-background": "rgb(255 255 255 / 0.12)",
  "--media-range-track-background": "rgb(255 255 255 / 0.3)",
  "--media-range-bar-color": "var(--accent)",
  "--media-font-family": "var(--text)",
} as React.CSSProperties;

/** Play, the time bar and mute. No time readout: media-chrome's names it differently from its text (axe label-content-name-mismatch). */
function Controls() {
  return (
    <VideoPlayerControlBar>
      <VideoPlayerPlayButton />
      <VideoPlayerTimeRange />
      <VideoPlayerMuteButton />
    </VideoPlayerControlBar>
  );
}

/** A real file from the episode's run, in the Kibo UI player: only its length loads until it is played. */
export function Video({ src, poster, label, className, tall = false }: { src: string; poster: string; label: string; className?: string; tall?: boolean }) {
  return (
    <VideoPlayer style={LOOK} className={cn("block overflow-hidden rounded-xl bg-[var(--ink)]", className)}>
      <VideoPlayerContent
        slot="media"
        src={src}
        poster={poster}
        aria-label={label}
        preload="metadata"
        playsInline
        // media-chrome adds tabindex to its media element before React hydrates.
        suppressHydrationWarning
        className={cn("block h-auto w-full object-cover", tall ? "aspect-[9/16]" : "aspect-video")}
      />
      <Controls />
    </VideoPlayer>
  );
}

/** The episode's MP3, in the same player as the videos. */
export function Audio({ src, label }: { src: string; label: string }) {
  return (
    <VideoPlayer audio style={LOOK} className="block w-full overflow-hidden rounded-xl bg-[var(--ink)]">
      <audio slot="media" src={src} preload="metadata" aria-label={label} suppressHydrationWarning />
      <Controls />
    </VideoPlayer>
  );
}
