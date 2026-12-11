import { FileIcon, FolderIcon } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { CarouselViewer } from "./CarouselViewer";
import { MEDIA } from "./podcast-data";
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
      return <CarouselViewer />;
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
      return <TranscriptPlayer />;
  }
}


/** Where an output's files land in the Library, under the text in the dark card. */
export function LibraryFiles({ folder, files }: { folder: string; files: string[] }) {
  return (
    <div className="mt-7">
      <div className="flex items-center gap-2 font-mono text-[12px] leading-snug text-[rgb(243_243_246/.6)]">
        <FolderIcon aria-hidden="true" className="size-3.5 shrink-0" />
        <span className="sr-only">In your Library, in </span>
        {folder}
      </div>
      <ul className="mt-3 flex flex-col gap-2 border-l border-white/12 pl-3.5">
        {files.map((f) => (
          <li key={f} className="flex min-w-0 items-center gap-2 text-[14px] text-[#f3f3f6]">
            <FileIcon aria-hidden="true" className="size-3.5 shrink-0 text-[#b9adff]" />
            <span className="truncate" title={f}>
              {f}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
