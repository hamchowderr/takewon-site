import Image from "next/image";
import type { ReactNode } from "react";
import { ClipTile } from "../template/ClipTile";
import { CLIENTS, CLIP_COUNT, EDITOR_FILES, MEDIA } from "./agencies-data";

function Caption({ children }: { children: ReactNode }) {
  return <figcaption className="mt-2.5 text-[13px] text-[var(--mute)]">{children}</figcaption>;
}

/** A screen from the app, as the demo agency's team or its client saw it. */
function Screen({ src, alt, caption, width = 1600, height }: { src: string; alt: string; caption: ReactNode; width?: number; height: number }) {
  return (
    <figure>
      <Image src={`${MEDIA}/${src}`} alt={alt} width={width} height={height} sizes="(min-width: 1024px) 720px, 100vw" className="h-auto w-full rounded-lg" />
      <Caption>{caption}</Caption>
    </figure>
  );
}

const CLIP_NUMBERS = Array.from({ length: CLIP_COUNT }, (_, i) => i + 1);

/** The real files (or app screens) one output tab shows, from the two clients' runs. */
export function OutputMedia({ id }: { id: string }) {
  switch (id) {
    case "clips":
      return (
        <div className="flex flex-col gap-7">
          {CLIENTS.map((c) => (
            <div key={c.id}>
              <p className="mb-3 text-[14px] font-medium">
                {c.name}, from {c.made}
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                {CLIP_NUMBERS.map((n) => (
                  <figure key={n}>
                    <ClipTile
                      src={`${MEDIA}/${c.id}-clip-${n}.mp4`}
                      poster={`${MEDIA}/${c.id}-clip-${n}.jpg`}
                      title={`${c.name}, clip ${n} of ${CLIP_COUNT}`}
                      label={`${c.name} clip ${n} of ${CLIP_COUNT}: captioned, with the ${c.name} logo, ending on the card “${c.card}”`}
                    />
                    <Caption>
                      Clip {n} of {CLIP_COUNT}
                    </Caption>
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </div>
      );
    case "approval":
      return (
        <div className="flex flex-col gap-5">
          <Screen src="portal.jpg" height={682} alt="The client's portal: Episode 8 with every file, each marked Ready for you, and a Review and comment button" caption="The client's portal: every file of the episode, no account needed" />
          <Screen src="review-room.jpg" height={560} alt="The review room opened from the portal, reviewing as the show's producer, after the producer approved" caption="The review room, after the show's producer approved" />
        </div>
      );
    case "editor":
      return (
        <div className="grid items-center gap-6 sm:grid-cols-[11fr_9fr]">
          <Screen src="editor.jpg" width={768} height={1128} alt="The run's Open in your editor dialog: an XML timeline, an FCPXML timeline, how to open, and the five finished clips" caption="On the What's Appening Highlights run" />
          <ul className="flex flex-col gap-4 text-[14px]" aria-label="The files it gives your editor">
            {EDITOR_FILES.map((f) => (
              <li key={f.name} className="flex flex-col gap-0.5">
                <span className="font-mono text-[13px] break-all">{f.name}</span>
                <span className="text-[var(--mute)]">{f.for}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    case "board":
      return <Screen src="board.jpg" height={1146} alt="The Episode 8 project for What's Appening Podcast: 13 slots, from the full episode and audio to five shorts and their thumbnails, all approved" caption="Episode 8: all 13 slots approved" />;
    default:
      return (
        <div className="flex flex-col gap-5">
          <Screen src="delivered.jpg" height={668} alt="Files, Clients, What's Appening Podcast, the Brand Every Clip folder: five branded clips" caption="Files, in the client's folder" />
          <div className="grid grid-cols-5 gap-3">
            {CLIP_NUMBERS.map((n) => (
              <figure key={n}>
                <Image src={`${MEDIA}/wa-clip-${n}.jpg`} alt={`Whats Appening Ep 8 with logo ${n} with card.mp4`} width={540} height={960} sizes="140px" className="h-auto w-full rounded-lg" />
              </figure>
            ))}
          </div>
        </div>
      );
  }
}
