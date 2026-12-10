import Image from "next/image";
import type { ReactNode } from "react";
import { MEDIA, TRANSCRIPT } from "./podcast-data";
import { Audio, Video } from "./Player";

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
          <figure>
            <Image src={`${MEDIA}/speaker-clip.jpg`} alt="A vertical clip where the frame holds on the person talking, captioned" width={720} height={1280} className="aspect-[9/16] h-auto w-full rounded-xl object-cover" />
            <Caption>Follows the speaker</Caption>
          </figure>
          <figure>
            <Image src={`${MEDIA}/fitted-clip.jpg`} alt="The same moment fitted into a vertical frame without following: small, with a blurred fill above and below" width={720} height={1280} className="aspect-[9/16] h-auto w-full rounded-xl object-cover" />
            <Caption>The same moment, fitted without following</Caption>
          </figure>
        </div>
      );
    case "teasers":
      return (
        <figure>
          <Video src={`${MEDIA}/teaser-15.mp4`} poster={`${MEDIA}/teaser-15.jpg`} label="The 15 second captioned teaser" />
          <Caption>The 15 second teaser. The 30 and 60 second ones start at the same moment and run on to a later pause.</Caption>
        </figure>
      );
    case "youtube":
      return (
        <figure>
          <Video src={`${MEDIA}/youtube-episode.mp4`} poster={`${MEDIA}/youtube-episode.jpg`} label="The episode as a YouTube video: the team's logo as cover art and a moving sound wave" />
          <Caption>20 seconds of the YouTube video, made from the MP3</Caption>
        </figure>
      );
    case "carousel":
      return (
        <figure>
          <div className="grid grid-cols-3 gap-3">
            {[1, 2, 3].map((n) => (
              <Image key={n} src={`${MEDIA}/carousel-${n}.jpg`} alt={`Carousel slide ${n} of 7`} width={720} height={900} className="h-auto w-full rounded-lg" />
            ))}
          </div>
          <Caption>The first 3 of its 7 slides</Caption>
        </figure>
      );
    case "thumbnails":
      return (
        <figure>
          <div className="grid gap-3 sm:grid-cols-2">
            <Image src={`${MEDIA}/thumbnail-1.jpg`} alt="A thumbnail with the host cut out beside the episode's name" width={1280} height={720} className="h-auto w-full rounded-lg" />
            <Image src={`${MEDIA}/thumbnail-3.jpg`} alt="A thumbnail with the guest cut out beside the episode's name" width={1280} height={720} className="h-auto w-full rounded-lg" />
          </div>
          <Caption>Two of the three it made</Caption>
        </figure>
      );
    default:
      return (
        <figure className="rounded-xl bg-white p-5 shadow-[0_0_0_1px_var(--line)] sm:p-6">
          <ol className="flex flex-col gap-3" aria-label="Four lines of the episode's transcript">
            {TRANSCRIPT.map((l) => (
              <li key={l.at} className="grid grid-cols-[3rem_1fr] gap-3 text-[15px] leading-relaxed">
                <span className="font-mono text-[13px] tabular-nums text-[var(--mute)]">{l.at}</span>
                <span className="text-[var(--ink)]">{l.text}</span>
              </li>
            ))}
          </ol>
          <Caption>Four of its lines, as takewon wrote them. Download it as text, SRT or VTT.</Caption>
        </figure>
      );
  }
}

