import type { ReactNode } from "react";
import { ClipTile } from "../template/ClipTile";
import { Video } from "../template/Player";
import { CLIPS, MEDIA, OPENINGS } from "./creators-data";

function Caption({ children }: { children: ReactNode }) {
  return (
    <figcaption className="mt-2.5 text-[13px] text-[var(--mute)]">
      {children}
    </figcaption>
  );
}

/** The real files one output tab shows, from the recording's runs. */
export function OutputMedia({ id }: { id: string }) {
  switch (id) {
    case "clips":
      return (
        <div className="flex flex-col gap-6">
          <p className="text-[14px] leading-relaxed text-[var(--soft)]">
            A few seconds from each clip. Press one to watch it with sound.
          </p>
          <div className="grid grid-cols-3 gap-3 sm:gap-5">
            {CLIPS.map((n) => (
              <figure key={n}>
                <ClipTile
                  src={`${MEDIA}/clip-${n}.mp4`}
                  poster={`${MEDIA}/clip-${n}.jpg`}
                  title={`Vertical clip, part ${n}`}
                  label={`Part ${n} of the vertical clips: the frame stays on him as he moves, the words lighting up in yellow`}
                />
                <Caption>{`Part ${n}`}</Caption>
              </figure>
            ))}
          </div>
        </div>
      );
    case "openings":
      return (
        <div className="flex flex-col gap-5">
          {OPENINGS.map((line, i) => (
            <figure key={line}>
              <Video
                src={`${MEDIA}/opening-${i + 1}.mp4`}
                poster={`${MEDIA}/opening-${i + 1}.jpg`}
                label={`The video opening with the line: ${line}`}
              />
              <Caption>{`Opening ${i + 1}: “${line}”`}</Caption>
            </figure>
          ))}
        </div>
      );
    case "broll":
      return (
        <figure>
          <Video
            src={`${MEDIA}/broll.mp4`}
            poster={`${MEDIA}/broll.jpg`}
            label="The talk with captions, and a cutaway of code on a laptop over it"
          />
          <Caption>The first 12 seconds, with its first cutaway</Caption>
        </figure>
      );
    default:
      return (
        <figure>
          <Video
            src={`${MEDIA}/clean.mp4`}
            poster={`${MEDIA}/clean.jpg`}
            label="The talk to camera with its long pauses taken out"
          />
          <Caption>The opening of the cleaned-up cut, 3:52 in all</Caption>
        </figure>
      );
  }
}
