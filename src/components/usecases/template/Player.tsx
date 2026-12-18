"use client";

import {
  VideoPlayer,
  VideoPlayerContent,
  VideoPlayerControlBar,
  VideoPlayerMuteButton,
  VideoPlayerPlayButton,
  VideoPlayerTimeRange,
} from "@/components/kibo-ui/video-player";
import { useId } from "react";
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
function Controls({ controller }: { controller?: string }) {
  return (
    <VideoPlayerControlBar {...(controller ? { mediacontroller: controller } : {})} className={controller ? "flex w-full" : undefined}>
      <VideoPlayerPlayButton />
      <VideoPlayerTimeRange className={controller ? "flex-1" : undefined} />
      <VideoPlayerMuteButton />
    </VideoPlayerControlBar>
  );
}

/**
 * A real file from the episode's run, in the Kibo UI player: only its length loads until it is played.
 * `controlsUnder` puts the controls in a strip under the picture, so they never cover burned-in captions.
 */
export function Video({
  src,
  poster,
  label,
  className,
  tall = false,
  square = false,
  controlsUnder = false,
  autoPlay = false,
}: {
  src: string;
  poster: string;
  label: string;
  className?: string;
  tall?: boolean;
  /** A square video, such as a crop for a feed post. */
  square?: boolean;
  controlsUnder?: boolean;
  autoPlay?: boolean;
}) {
  const id = useId().replace(/:/g, "");
  const media = (
    <VideoPlayerContent
      slot="media"
      src={src}
      poster={poster}
      aria-label={label}
      preload="metadata"
      playsInline
      autoPlay={autoPlay}
      // media-chrome adds tabindex to its media element before React hydrates.
      suppressHydrationWarning
      className={cn("block h-auto w-full object-cover", tall ? "aspect-[9/16]" : square ? "aspect-square" : "aspect-video")}
    />
  );
  if (controlsUnder) {
    return (
      <div style={LOOK} className={cn("overflow-hidden rounded-xl bg-[var(--ink)]", className)}>
        <VideoPlayer id={`player-${id}`} style={LOOK} className="block">
          {media}
        </VideoPlayer>
        <Controls controller={`player-${id}`} />
      </div>
    );
  }
  return (
    <VideoPlayer style={LOOK} className={cn("block overflow-hidden rounded-xl bg-[var(--ink)]", className)}>
      {media}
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
