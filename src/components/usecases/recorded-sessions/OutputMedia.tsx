import Image from "next/image";
import type { ReactNode } from "react";
import { CarouselViewer } from "../template/CarouselViewer";
import { Audio, Video } from "../template/Player";
import { TranscriptPlayer } from "../template/TranscriptPlayer";
import { CAROUSEL_SLIDES, CHAPTERS, CLIPS, MEDIA, TRANSCRIPT } from "./sessions-data";

/** A small caption under a file: what it is, in the same words the app's Library uses. */
function Caption({ children }: { children: ReactNode }) {
  return <figcaption className="mt-2.5 text-[13px] text-[var(--mute)]">{children}</figcaption>;
}

/** The real file (or files) one output tab shows, from the day 8 runs. */
export function OutputMedia({ id }: { id: string }) {
  switch (id) {
    case "replay":
      return (
        <div className="flex flex-col gap-5">
          <figure>
            <Video src={`${MEDIA}/session-clip.mp4`} poster={`${MEDIA}/session-clip.jpg`} label="The session from 18:18: the screen share of Remotion previewing an animation, with the teacher's camera in the corner" />
            <Caption>The replay, from 18:18</Caption>
          </figure>
          <figure>
            <Audio src={`${MEDIA}/replay.mp3`} label="The session's MP3, its sound evened out, the same 46 seconds" />
            <Caption>The MP3 for a podcast feed, the same 46 seconds</Caption>
          </figure>
          <figure>
            <Image src={`${MEDIA}/replay-thumbnail.jpg`} alt="The thumbnail it picked for the replay" width={1152} height={720} className="h-auto w-full rounded-lg" />
            <Caption>The thumbnail</Caption>
          </figure>
        </div>
      );
    case "chapters":
      return (
        <TranscriptPlayer
          lines={CHAPTERS.map((c) => ({ at: c.at, t: c.t, text: c.title }))}
          src={`${MEDIA}/chapters.mp4`}
          poster={`${MEDIA}/chapters.jpg`}
          label="The first eight seconds of each of the session's eleven chapters, in turn"
          listLabel="The session's chapters"
          caption="All eleven chapters it wrote, with where each starts. Pick one to see the session there."
        />
      );
    case "clips":
      return (
        <div className="grid grid-cols-2 gap-4">
          {CLIPS.map((n) => (
            <figure key={n} className={n === 1 ? "col-span-2" : undefined}>
              <Video src={`${MEDIA}/clip-${n}.mp4`} poster={`${MEDIA}/clip-${n}.jpg`} label={`Highlight clip ${n} of ${CLIPS.length}: a moment from the session's screen share, captioned`} />
              <Caption>
                Clip {n} of {CLIPS.length}
              </Caption>
            </figure>
          ))}
        </div>
      );
    case "carousel":
      return <CarouselViewer media={MEDIA} slides={CAROUSEL_SLIDES} />;
    default:
      return (
        <TranscriptPlayer
          lines={TRANSCRIPT}
          src={`${MEDIA}/session-clip.mp4`}
          poster={`${MEDIA}/session-clip.jpg`}
          label="The session from 18:18, the teacher talking over the screen share"
          listLabel="The transcript of those seconds"
          caption="The lines as takewon wrote them, timed to the session. Play it, or pick a line to jump there."
        />
      );
  }
}
