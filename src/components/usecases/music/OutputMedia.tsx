import Image from "next/image";
import type { ReactNode } from "react";
import { ClipTile } from "../template/ClipTile";
import { Video } from "../template/Player";
import { Loop } from "../template/Recording";
import { MEDIA, TEASERS } from "./music-data";

function Caption({ children }: { children: ReactNode }) {
  return (
    <figcaption className="mt-2.5 text-[13px] text-[var(--mute)]">
      {children}
    </figcaption>
  );
}

/** The real files one output tab shows, from the song's runs. */
export function OutputMedia({ id }: { id: string }) {
  switch (id) {
    case "release":
      return (
        <div className="flex flex-col gap-5">
          <div className="grid grid-cols-[3fr_1fr] items-start gap-4 sm:gap-5">
            <figure>
              <Video
                src={`${MEDIA}/release.mp4`}
                poster={`${MEDIA}/release.jpg`}
                label="The release video: the cover art over a blurred copy of itself, with a sound wave moving with the song"
              />
              <Caption>16:9 for YouTube</Caption>
            </figure>
            <figure>
              <ClipTile
                src={`${MEDIA}/release-vertical.mp4`}
                poster={`${MEDIA}/release-vertical.jpg`}
                title="The vertical release video"
                label="The vertical release video: the cover art with its sound wave, for Reels, Shorts and TikTok"
              />
              <Caption>Vertical</Caption>
            </figure>
          </div>
          <figure className="grid grid-cols-[3fr_1fr] items-center gap-4 sm:gap-5">
            <Image
              src={`${MEDIA}/release-thumb.jpg`}
              alt="The thumbnail it picked from the release video: the cover art over a blurred copy"
              width={1280}
              height={720}
              sizes="(min-width: 1024px) 480px, 70vw"
              className="h-auto w-full rounded-lg"
            />
            <figcaption className="text-[13px] text-[var(--mute)]">
              The thumbnail, picked from the video
            </figcaption>
          </figure>
        </div>
      );
    case "lyric":
      return (
        <figure>
          <Video
            src={`${MEDIA}/lyric-verse.mp4`}
            poster={`${MEDIA}/lyric-verse.jpg`}
            label="A verse of the lyric video: the words over the cover art, each one turning yellow as it is sung"
          />
          <Caption>One verse, at 0:25</Caption>
        </figure>
      );
    case "teasers":
      return (
        <div className="flex flex-col gap-6">
          <p className="text-[14px] leading-relaxed text-[var(--soft)]">
            Three parts of the song, 15 seconds each. Post all three and keep
            the part that pulls people in.
          </p>
          <div className="grid grid-cols-3 gap-3 sm:gap-5">
            {TEASERS.map((n) => (
              <figure key={n}>
                <ClipTile
                  src={`${MEDIA}/teaser-${n}.mp4`}
                  poster={`${MEDIA}/teaser-${n}.jpg`}
                  title={`Teaser ${n} of 3`}
                  label={`Teaser ${n} of 3: 15 seconds of the song over the cover art, with a moving sound wave`}
                />
                <Caption>{`Teaser ${n}`}</Caption>
              </figure>
            ))}
          </div>
        </div>
      );
    default:
      return (
        <div className="grid grid-cols-2 gap-4 sm:gap-6">
          <figure>
            <Loop
              src={`${MEDIA}/canvas-cover.mp4`}
              poster={`${MEDIA}/canvas-cover.jpg`}
              label="The Canvas from the cover art: the art over a blurred copy, slowly zooming in and back out"
              width={540}
              height={960}
              className="block aspect-[9/16] h-auto w-full rounded-xl object-cover"
            />
            <Caption>From the cover art, 8 seconds</Caption>
          </figure>
          <figure>
            <Loop
              src={`${MEDIA}/canvas-video.mp4`}
              poster={`${MEDIA}/canvas-video.jpg`}
              label="The Canvas from the music video: one shot of the artist on a golf course at sunset"
              width={540}
              height={960}
              className="block aspect-[9/16] h-auto w-full rounded-xl object-cover"
            />
            <Caption>From the music video, 4.5 seconds</Caption>
          </figure>
        </div>
      );
  }
}
