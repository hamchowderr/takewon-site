import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { siApplepodcasts, siInstagram, siSpotify, siTiktok, siYoutube } from "simple-icons";
import { DropboxMark, GoogleDriveMark, GoogleMeetMark, OneDriveMark, TeamsMark, ZoomMark } from "@/components/brand/AppLogos";
import { BrandIcon } from "@/components/brand/Logo";
import { EarlyAccess } from "@/components/sections/EarlyAccess";
import { FaqList } from "@/components/sections/Faq";
import { EpisodeOutputs } from "./EpisodeOutputs";
import { Video } from "./Player";
import { ReadyMades } from "./ReadyMades";
import { Recording } from "./Recording";
import { HERO, MEASURES, MEDIA, POINTS, QUESTIONS, RUN_STEPS } from "./podcast-data";

const H2 = "text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[1.1] tracking-[-0.03em] text-balance";
const LEDE = "mt-3 max-w-[60ch] text-[17px] leading-relaxed text-pretty text-[var(--soft)]";

const COMES_IN: { name: string; mark: ReactNode }[] = [
  { name: "Zoom", mark: <ZoomMark /> },
  { name: "Google Meet", mark: <GoogleMeetMark /> },
  { name: "Microsoft Teams", mark: <TeamsMark /> },
  { name: "Dropbox", mark: <DropboxMark /> },
  { name: "Google Drive", mark: <GoogleDriveMark /> },
  { name: "OneDrive", mark: <OneDriveMark /> },
];

const MADE_FOR = [
  { name: "YouTube", icon: siYoutube },
  { name: "Spotify", icon: siSpotify },
  { name: "Apple Podcasts", icon: siApplepodcasts },
  { name: "TikTok", icon: siTiktok },
  { name: "Instagram", icon: siInstagram },
];

function Logos({ label, items }: { label: string; items: { name: string; mark: ReactNode }[] }) {
  return (
    <div>
      <h3 className="text-[14px] font-semibold text-[var(--mute)]">{label}</h3>
      <ul className="mt-4 grid grid-cols-3 gap-x-4 gap-y-6 sm:grid-cols-6" aria-label={label}>
        {items.map((it) => (
          <li key={it.name} className="flex flex-col items-center gap-2 text-center text-[13px] text-[var(--soft)]">
            <span className="flex size-12 items-center justify-center rounded-xl bg-white shadow-[0_0_0_1px_rgba(0,0,0,.05),0_4px_12px_rgba(0,0,0,.05)] [&_svg]:size-6">{it.mark}</span>
            {it.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A text column beside a screen recording, for the sections that show the app at work. */
function Split({ id, clip, title, lede, children, media, flip = false }: { id: string; clip: string; title: string; lede: string; children?: ReactNode; media: ReactNode; flip?: boolean }) {
  return (
    <section data-clip={clip} id={id} aria-labelledby={`${id}-title`} className="py-[clamp(48px,7vw,96px)]">
      <div className={`wrap grid items-center gap-10 lg:gap-16 ${flip ? "lg:grid-cols-[1.45fr_1fr]" : "lg:grid-cols-[1fr_1.45fr]"}`}>
        <div className={flip ? "lg:order-2" : undefined}>
          <h2 id={`${id}-title`} className={H2}>
            {title}
          </h2>
          <p className={LEDE}>{lede}</p>
          {children}
        </div>
        <div className={flip ? "lg:order-1" : undefined}>{media}</div>
      </div>
    </section>
  );
}

/**
 * takewon for podcast teams, its own page: what one real episode became, how it ran, the
 * back catalogue, review, the ready-mades, a podcast team's questions, then the beta form.
 */
export function PodcastPage() {
  return (
    <>
      <section data-clip="Intro" className="pt-[clamp(32px,5vw,64px)] pb-[clamp(40px,6vw,80px)]" aria-labelledby="uc-title">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <nav aria-label="Breadcrumb" className="uc-crumbs">
              <Link href="/use-cases">Use Cases</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Podcast Teams</span>
            </nav>
            <h1 id="uc-title" className="mt-4 max-w-[16ch] font-display text-[clamp(2.4rem,5vw,4rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-balance">
              {HERO.title}
            </h1>
            <p className="mt-5 max-w-[46ch] text-[clamp(17px,1.5vw,19px)] leading-relaxed text-pretty text-[var(--soft)]">{HERO.lede}</p>
            <div className="uc-ctas mt-8 !justify-start">
              <Link className="btn dark" href="#early">
                Join the Beta
              </Link>
              <Link className="btn" href="#ready-mades">
                See the Podcast Ready-Mades
              </Link>
            </div>
          </div>
          <figure className="mx-auto w-full max-w-[300px]">
            <Video tall src={`${MEDIA}/speaker-clip.mp4`} poster={`${MEDIA}/speaker-clip.jpg`} label="A captioned vertical clip from episode 8 of What's Appening, following whoever is talking" />
            <figcaption className="mt-3 text-center text-[13px] text-[var(--mute)]">A clip takewon cut from episode 8 of What&rsquo;s Appening</figcaption>
          </figure>
        </div>
      </section>

      <section data-clip="Where" aria-labelledby="where-title" className="py-[clamp(40px,6vw,80px)]">
        <div className="wrap">
          <h2 id="where-title" className={H2}>
            Where your episodes already are
          </h2>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
            <Logos label="Comes in from" items={COMES_IN} />
            <Logos label="Made for" items={MADE_FOR.map((m) => ({ name: m.name, mark: <BrandIcon icon={m.icon} /> }))} />
          </div>
          <ul className="mt-14 grid gap-8 md:grid-cols-3">
            {POINTS.map((p) => (
              <li key={p.title}>
                <h3 className="font-display text-[1.1rem] tracking-[-0.01em] text-[var(--ink)]">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[var(--soft)]">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <EpisodeOutputs />

      <Split
        id="how"
        clip="How"
        title="How it runs"
        lede="Podcast Package on the episode, as the run page shows it. Each step lights up as it finishes."
        media={<Recording name="podcast-run" label="Podcast Package running on the episode: intro and outro, music, loudness and MP3, each step finishing in turn" />}
      >
        <ol className="mt-8 flex flex-col gap-5">
          {RUN_STEPS.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[2rem_1fr] gap-3">
              <span className="font-mono text-[13px] tabular-nums text-[var(--mute)]" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>
                <span className="font-semibold text-[var(--ink)]">{s.title}</span>
                <span className="mt-1 block text-[15px] leading-relaxed text-[var(--soft)]">{s.body}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-[15px] leading-relaxed text-[var(--soft)]">
          Automations set to follow it start by themselves when it is done, like the YouTube video from the MP3.
        </p>
      </Split>

      <section data-clip="Measured" aria-labelledby="measured-title" className="bg-[var(--panel)] py-[clamp(48px,7vw,96px)]">
        <div className="wrap">
          <h2 id="measured-title" className={`${H2} max-w-[24ch]`}>
            What your show is measured on
          </h2>
          <ul className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {MEASURES.map((m) => (
              <li key={m.title} className="border-t border-[var(--line)] pt-5">
                <h3 className="font-display text-[1.25rem] tracking-[-0.015em] text-[var(--ink)]">{m.title}</h3>
                <p className="mt-2 max-w-[48ch] text-[16px] leading-relaxed text-[var(--soft)]">{m.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Split
        id="catalogue"
        clip="Catalogue"
        flip
        title="Your back catalogue too"
        lede="Drop old episodes into a Dropbox folder you picked, or a folder the desktop app watches, and the same automations run on each one. Every episode is transcribed once, so you can search what was ever said and open the episode at that moment."
        media={<Recording name="podcast-library" label="Searching the Library for APIs opens episode 8 at the moment it was said" />}
      />

      <Split
        id="review"
        clip="Review"
        title="Your editor or client checks first"
        lede="Add an approval step and the clips wait in Review. Pause on a moment, leave a comment there, then approve or send them back. Nothing goes on until someone says yes."
        media={<Recording name="podcast-review" label="Reviewing the episode's clips: a comment on the paused moment, then Approve" />}
      />

      <ReadyMades />

      <section data-clip="FAQ" className="faq" id="faq" aria-labelledby="faq-title">
        <div className="wrap faq-in">
          <div className="sec-head">
            <h2 id="faq-title">Questions podcast teams ask</h2>
          </div>
          <FaqList items={QUESTIONS} />
        </div>
      </section>

      <section data-clip="Close" aria-labelledby="close-title" className="pt-[clamp(48px,7vw,96px)]">
        <div className="wrap">
          <div className="grid grid-cols-2 gap-3 overflow-hidden rounded-2xl">
            <Image src={`${MEDIA}/host.jpg`} alt="The host of What's Appening on the call" width={1280} height={720} sizes="(max-width: 1200px) 50vw, 600px" className="h-auto w-full" />
            <Image src={`${MEDIA}/guest.jpg`} alt="The guest on the same call" width={1280} height={720} sizes="(max-width: 1200px) 50vw, 600px" className="h-auto w-full" />
          </div>
          <h2 id="close-title" className={`${H2} mx-auto mt-10 max-w-[24ch] text-center`}>
            Record the next one. The rest is already set up.
          </h2>
        </div>
      </section>

      <EarlyAccess />
    </>
  );
}
