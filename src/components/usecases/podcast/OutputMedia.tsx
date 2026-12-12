import Image from "next/image";
import type { ReactNode } from "react";
import { CarouselViewer } from "../template/CarouselViewer";
import { cn } from "@/lib/utils";
import { CAROUSEL_SLIDES, MEDIA, TRANSCRIPT } from "./podcast-data";
import { ClipTile } from "../template/ClipTile";
import { Audio, Video } from "../template/Player";
import { TranscriptPlayer } from "../template/TranscriptPlayer";
import { YouTubeWatch } from "./YouTubeWatch";

/** A small caption under a file: what it is, in the same words the app's Library uses. */
function Caption({ children }: { children: ReactNode }) {
  return <figcaption className="mt-2.5 text-[13px] text-[var(--mute)]">{children}</figcaption>;
}

/** The real file (or files) one output tab shows, from the episode 8 run. */
export function OutputMedia({ id }: { id: string }) {
  switch (id) {
    case "episode":
      return (
        <div className="flex flex-col gap-5">
          <figure>
            <Video src={`${MEDIA}/finished-episode.mp4`} poster={`${MEDIA}/finished-episode.jpg`} label="The finished episode opening on the show's intro, then the call" />
            <Caption>The video, opening on the intro</Caption>
          </figure>
          <figure>
            <Audio src={`${MEDIA}/finished-episode.mp3`} label="The finished episode's MP3: intro, music and the start of the call" />
            <Caption>The MP3 for the feed, first 50 seconds</Caption>
          </figure>
        </div>
      );
    case "clips":
      return (
        <div className="grid grid-cols-2 gap-4 sm:gap-6">
          {[1, 2].map((n) => (
            <figure key={n}>
              <ClipTile
                src={`${MEDIA}/speaker-clip${n === 1 ? "" : "-2"}.mp4`}
                poster={`${MEDIA}/speaker-clip${n === 1 ? "" : "-2"}.jpg`}
                title={`Clip ${n}`}
                label={`Clip ${n}: a vertical clip where the frame holds on whoever is talking, captioned`}
              />
              <Caption>Clip {n}</Caption>
            </figure>
          ))}
        </div>
      );
    case "teasers":
      return (
        <div className="flex flex-col gap-4">
          <figure>
            <Video src={`${MEDIA}/teaser-15.mp4`} poster={`${MEDIA}/teaser-15.jpg`} label="The 15 second captioned teaser" />
            <Caption>15 seconds</Caption>
          </figure>
          <div className="grid grid-cols-2 gap-4">
            {[30, 60].map((n) => (
              <figure key={n}>
                <Video src={`${MEDIA}/teaser-${n}.mp4`} poster={`${MEDIA}/teaser-${n}.jpg`} label={`The ${n} second captioned teaser`} />
                <Caption>{n} seconds</Caption>
              </figure>
            ))}
          </div>
        </div>
      );
    case "youtube":
      return (
        <div className="flex flex-col gap-5">
          <YouTubeWatch />
          <figure>
            <Audio src={`${MEDIA}/youtube-source.mp3`} label="The episode's MP3 the YouTube video was made from, same 20 seconds" />
            <Caption>The MP3 it was made from, for shows recorded as audio only</Caption>
          </figure>
        </div>
      );
    case "carousel":
      return <CarouselViewer media={MEDIA} slides={CAROUSEL_SLIDES} />;
    case "thumbnails":
      return (
        <figure>
          <div className="grid grid-cols-2 gap-3">
            {[1, 2, 3].map((n) => (
              <Image
                key={n}
                src={`${MEDIA}/clear-thumbnail-${n}.jpg`}
                alt={`Thumbnail ${n} of 3: ${n === 2 ? "the host" : "the guest"} cut out beside the episode's name`}
                width={1280}
                height={720}
                className={cn("h-auto w-full rounded-lg", n === 1 && "col-span-2")}
              />
            ))}
          </div>
          <Caption>All three it made, to pick from</Caption>
        </figure>
      );
    default:
      return (
        <TranscriptPlayer
          lines={TRANSCRIPT}
          src={`${MEDIA}/transcript-clip.mp4`}
          poster={`${MEDIA}/transcript-clip.jpg`}
          label="Twenty seconds of the episode, the host then the guest talking"
          listLabel="The transcript of those twenty seconds"
          caption="The lines as takewon wrote them, timed to the episode. Play it, or pick a line to jump there."
        />
      );
  }
}


