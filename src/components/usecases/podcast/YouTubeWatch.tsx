import Image from "next/image";
import { siYoutube } from "simple-icons";
import { MEDIA } from "./podcast-data";
import { Video } from "../template/Player";

/**
 * The YouTube video the run made, shown the way it sits on a YouTube watch page: the player,
 * the episode's name, and the demo team's channel. Only what the run really made is shown, so
 * there are no views, likes or subscriber counts.
 */
export function YouTubeWatch() {
  return (
    <figure className="m-0 overflow-hidden rounded-xl bg-white text-[#0f0f0f] shadow-[0_1px_2px_rgb(0_0_0/.06),0_8px_24px_-12px_rgb(0_0_0/.18)]" aria-label="How the video looks on YouTube">
      <div className="flex items-center gap-1 px-4 py-2.5" aria-hidden="true">
        <svg viewBox="0 0 24 24" className="h-[18px] w-[26px]" fill={`#${siYoutube.hex}`}>
          <path d={siYoutube.path} />
        </svg>
        <span className="text-[15px] font-semibold tracking-[-0.04em]">YouTube</span>
      </div>
      <Video
        className="rounded-none"
        src={`${MEDIA}/youtube-episode.mp4`}
        poster={`${MEDIA}/youtube-episode.jpg`}
        label="The episode as a YouTube video: the team's logo as cover art and a moving sound wave"
      />
      <div className="px-4 pt-3 pb-4">
        <p className="text-[17px] leading-snug font-semibold">Whats Appening Ep 8</p>
        <div className="mt-2.5 flex items-center gap-2.5">
          <Image src={`${MEDIA}/northlight-logo.png`} alt="" width={36} height={36} className="size-9 rounded-full bg-[#fff3ec]" />
          <span className="text-[14px] font-semibold">Northlight Media</span>
        </div>
      </div>
      <figcaption className="sr-only">20 seconds of the YouTube video, as it shows on YouTube</figcaption>
    </figure>
  );
}
