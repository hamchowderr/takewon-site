"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { slug } from "@/lib/slug";
import { MEDIA, OUTPUTS, TRANSCRIPT } from "./podcast-data";
import { Audio, Video } from "./Player";

/** A small caption under a file: what it is, in the same words the app's Library uses. */
function Caption({ children }: { children: ReactNode }) {
  return <figcaption className="mt-2.5 text-[13px] text-[var(--mute)]">{children}</figcaption>;
}

/** The real file (or files) one output tab shows, from the episode 8 run. */
function Media({ id }: { id: string }) {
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

/**
 * Section 3: one tab per thing a single episode becomes, each showing the real file from the
 * episode's run beside a few words on how it was made.
 */
export function EpisodeOutputs() {
  const [at, setAt] = useState(slug(OUTPUTS[0]!.name));
  return (
    <section data-clip="Outputs" id="outputs" aria-labelledby="outputs-title" className="py-[clamp(48px,7vw,96px)]">
      <div className="wrap">
        <h2 id="outputs-title" className="mx-auto max-w-[24ch] text-center text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[1.1] tracking-[-0.03em] text-balance">
          One episode, everything that comes out
        </h2>
        <p className="mx-auto mt-3 max-w-[60ch] text-center text-[17px] leading-relaxed text-pretty text-[var(--soft)]">
          All of it made from a 4 minute cut of one real episode, by the ready-mades below, with nobody editing.
        </p>
        <Tabs value={at} onValueChange={setAt} className="mx-auto mt-10 w-full max-w-[1040px] gap-8">
          <TabsList aria-label="What one episode becomes" className="mx-auto h-auto w-full flex-wrap justify-center gap-x-7 gap-y-1 rounded-none bg-transparent p-0 shadow-[inset_0_-1px_0_var(--line)] group-data-[orientation=horizontal]/tabs:h-auto max-sm:flex-nowrap max-sm:justify-start max-sm:gap-x-5 max-sm:overflow-x-auto max-sm:[scrollbar-width:none] max-sm:[&::-webkit-scrollbar]:hidden">
            {OUTPUTS.map((o) => (
              <TabsTrigger
                key={o.id}
                value={slug(o.name)}
                className="h-auto flex-none cursor-pointer rounded-none border-0 border-b-2 border-transparent bg-transparent px-0 pt-2 pb-3 text-[15px] font-semibold text-[var(--soft)] shadow-none transition-colors hover:text-[var(--ink)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] data-[state=active]:border-[var(--ink)] data-[state=active]:bg-transparent data-[state=active]:text-[var(--ink)] data-[state=active]:shadow-none max-sm:text-[14px]"
              >
                {o.tab}
              </TabsTrigger>
            ))}
          </TabsList>
          {OUTPUTS.map((o) => (
            <TabsContent key={o.id} value={slug(o.name)} forceMount className="data-[state=inactive]:hidden">
              <div className="grid items-start gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
                <div className={o.id === "clips" ? "mx-auto w-full max-w-[520px]" : undefined}>
                  <Media id={o.id} />
                </div>
                <div className="lg:pt-2">
                  <h3 className="font-display text-[1.35rem] leading-tight tracking-[-0.02em] text-[var(--ink)]">{o.name}</h3>
                  <p className="mt-3 text-[16px] leading-relaxed text-pretty text-[var(--soft)]">{o.body}</p>
                  <p className="mt-5 text-[14px] text-[var(--mute)]">
                    Made by <span className="font-semibold text-[var(--ink)]">{o.made}</span>
                  </p>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
