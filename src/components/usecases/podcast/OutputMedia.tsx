import { FileIcon, FolderIcon, FolderOpenIcon } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { CarouselViewer } from "./CarouselViewer";
import { cn } from "@/lib/utils";
import { EPISODE_LIBRARY, MEDIA } from "./podcast-data";
import { Audio, Video } from "./Player";
import { TranscriptPlayer } from "./TranscriptPlayer";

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
              <Video
                tall
                src={`${MEDIA}/speaker-clip${n === 1 ? "" : "-2"}.mp4`}
                poster={`${MEDIA}/speaker-clip${n === 1 ? "" : "-2"}.jpg`}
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
          <figure>
            <Video src={`${MEDIA}/youtube-episode.mp4`} poster={`${MEDIA}/youtube-episode.jpg`} label="The episode as a YouTube video: the team's logo as cover art and a moving sound wave" />
            <Caption>20 seconds of the YouTube video</Caption>
          </figure>
          <figure>
            <Audio src={`${MEDIA}/youtube-source.mp3`} label="The episode's MP3 the YouTube video was made from, same 20 seconds" />
            <Caption>The MP3 it was made from, for shows recorded as audio only</Caption>
          </figure>
        </div>
      );
    case "carousel":
      return <CarouselViewer />;
    case "thumbnails":
      return (
        <figure>
          <div className="grid grid-cols-2 gap-3">
            {[1, 2, 3].map((n) => (
              <Image
                key={n}
                src={`${MEDIA}/thumbnail-${n}.jpg`}
                alt={`Thumbnail ${n} of 3: ${n === 1 ? "the host" : "the guest"} cut out beside the episode's name`}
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
      return <TranscriptPlayer />;
  }
}


/** Where an output's files land in the Library, under the text in the dark card. */
/**
 * The episode's whole Library, every folder it filled, with this tab's folder open on its files
 * and the rest showing how many they hold.
 */
export function LibraryTree({ open }: { open: string }) {
  const top = (f: string) => (f.startsWith("Finished/") ? "Finished" : f);
  const firstFinished = EPISODE_LIBRARY.findIndex((d) => top(d.folder) === "Finished");
  return (
    <div className="mt-7">
      <div className="flex items-center gap-2 text-[12px] leading-snug text-[rgb(243_243_246/.6)]">
        <span className="font-mono">Library</span>
        <span aria-hidden="true">·</span>
        <span>Everything from Whats Appening Ep 8</span>
      </div>
      <ul className="mt-3 flex flex-col gap-1 font-mono text-[12.5px] leading-snug" aria-label="The episode's folders in the Library">
        {EPISODE_LIBRARY.map((d, i) => {
          const isOpen = d.folder === open;
          const group = top(d.folder);
          const showGroup = i === firstFinished;
          const name = group === "Finished" ? d.folder.slice(9) : d.folder;
          return (
            <li key={d.folder} className={group === "Finished" ? "pl-0" : undefined} aria-current={isOpen ? "true" : undefined}>
              {showGroup ? (
                <div className="flex items-center gap-2 py-0.5 text-[rgb(243_243_246/.6)]">
                  <FolderOpenIcon aria-hidden="true" className="size-3.5 shrink-0" />
                  Finished
                </div>
              ) : null}
              <div
                className={cn(
                  "flex min-w-0 items-center gap-2 py-0.5",
                  group === "Finished" && "pl-5",
                  isOpen ? "text-[#b9adff]" : "text-[rgb(243_243_246/.6)]",
                )}
              >
                {isOpen ? <FolderOpenIcon aria-hidden="true" className="size-3.5 shrink-0" /> : <FolderIcon aria-hidden="true" className="size-3.5 shrink-0" />}
                <span className="truncate">{name}</span>
                {isOpen ? null : <span className="ml-auto shrink-0 tabular-nums">{d.count ?? d.files.length}</span>}
              </div>
              {isOpen ? (
                <ul className={cn("mt-1 mb-1.5 flex flex-col gap-1.5 border-l border-white/12 pl-3.5 font-sans text-[14px]", group === "Finished" ? "ml-[27px]" : "ml-[7px]")}>
                  {d.files.map((f) => (
                    <li key={f} className="flex min-w-0 items-center gap-2 text-[#f3f3f6]">
                      <FileIcon aria-hidden="true" className="size-3.5 shrink-0 text-[#b9adff]" />
                      <span className="truncate" title={f}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
