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

/** The real file (or files) one output tab shows, from the talk's runs. */
export function OutputMedia({ id }: { id: string }) {
  switch (id) {
    case "replay":
      return (
        <div className="flex flex-col gap-5">
          <figure>
            <Video src={`${MEDIA}/session-clip.mp4`} poster={`${MEDIA}/session-clip.jpg`} label="The talk from 8:42: someone in the room asks why it runs on a server, and the speaker answers on stage" />
            <Caption>The replay, from 8:42</Caption>
          </figure>
          <figure>
            <Audio src={`${MEDIA}/replay.mp3`} label="The session's MP3, its sound evened out, the same 43 seconds" />
            <Caption>The MP3 for a podcast feed, the same 43 seconds</Caption>
          </figure>
          <figure>
            <Image src={`${MEDIA}/replay-thumbnail.jpg`} alt="The thumbnail it picked for the replay" width={1280} height={720} className="h-auto w-full rounded-lg" />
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
          label="The first eight seconds of each of the talk's twelve chapters, in turn"
          listLabel="The talk's chapters"
          caption="All twelve chapters it wrote, with where each starts. Pick one to see the talk there."
        />
      );
    case "clips":
      return (
        <div className="grid grid-cols-2 gap-4">
          {CLIPS.map((n) => (
            <figure key={n}>
              <Video src={`${MEDIA}/clip-${n}.mp4`} poster={`${MEDIA}/clip-${n}.jpg`} label={`Highlight clip ${n} of ${CLIPS.length}: a moment from the talk on stage, captioned`} />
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
          label="The talk from 8:42, a question from the room and the answer"
          listLabel="The transcript of those seconds"
          caption="The lines as takewon wrote them, timed to the talk. Play it, or pick a line to jump there."
        />
      );
  }
}
