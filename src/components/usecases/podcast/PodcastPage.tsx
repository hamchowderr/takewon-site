import { AudioWaveform, CalendarCheck2, History, type LucideIcon, Timer } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { siApplepodcasts, siInstagram, siSpotify, siTiktok, siYoutube } from "simple-icons";
import { Cta1 } from "@/components/ballmac/blocks/cta-1/cta-1";
import { DropboxMark, GoogleDriveMark, GoogleMeetMark, OneDriveMark, TeamsMark, ZoomMark } from "@/components/brand/AppLogos";
import { BrandIcon } from "@/components/brand/Logo";
import { BrandMark } from "@/components/brand/BrandMark";
import { FaqSection } from "@/components/hyperblur/faq-section";
import { FeaturesLiveTabs } from "@/components/hyperblur/features-live-tabs";
import { HeroScrollExpand } from "@/components/hyperblur/hero-scroll-expand";
import { EarlyAccess } from "@/components/sections/EarlyAccess";
import { type HubApp, IntegrationHub } from "@/components/uiloft/integration-hub";
import { LibraryTree } from "../template/LibraryTree";
import { ReadyMades } from "../template/ReadyMades";
import { Loop } from "../template/Recording";
import { SoundDialog } from "../template/SoundDialog";
import { OutputMedia } from "./OutputMedia";
import { HowItRuns } from "./HowItRuns";
import { EPISODE_LIBRARY, HERO, MEASURES, MEDIA, OUTPUTS, QUESTIONS, READY_ART, READY_MADES } from "./podcast-data";

const H2 = "font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-balance";
const LEDE = "mt-4 max-w-[56ch] text-[clamp(16px,1.4vw,18px)] leading-relaxed text-pretty text-[var(--soft)]";

const COMES_IN: HubApp[] = [
  { name: "Zoom", text: "Cloud recordings come in by themselves", mark: <ZoomMark /> },
  { name: "Google Meet", text: "Meet recordings come in by themselves", mark: <GoogleMeetMark /> },
  { name: "Microsoft Teams", text: "Teams recordings come in by themselves", mark: <TeamsMark /> },
  { name: "Dropbox", text: "Drop an episode in a folder you picked", mark: <DropboxMark /> },
  { name: "Google Drive", text: "Drop an episode in a folder you picked", mark: <GoogleDriveMark /> },
  { name: "OneDrive", text: "Drop an episode in a folder you picked", mark: <OneDriveMark /> },
];

const MADE_FOR = [
  { name: "YouTube", icon: siYoutube, text: "The episode video, teasers and thumbnails" },
  { name: "Spotify", icon: siSpotify, text: "The MP3, brought to -14 LUFS" },
  { name: "Apple Podcasts", icon: siApplepodcasts, text: "The MP3, at -16 LUFS if you set it" },
  { name: "TikTok", icon: siTiktok, text: "Vertical clips that follow the speaker" },
  { name: "Instagram", icon: siInstagram, text: "Clips, teasers and the carousel" },
];

/** One icon per measure, in the accent, above its words. */
const MEASURE_ICONS: Record<string, LucideIcon> = {
  "Time from recording to release": Timer,
  "Clips every week": CalendarCheck2,
  "The same sound every episode": AudioWaveform,
  "Old episodes put to work": History,
};

/** The still on each output's tab, from the same run. */
const MINI: Record<string, string> = {
  episode: "finished-episode.jpg",
  clips: "speaker-clip.jpg",
  teasers: "teaser-15.jpg",
  youtube: "youtube-episode.jpg",
  carousel: "carousel-1.jpg",
  thumbnails: "clear-thumbnail-1.jpg",
  transcript: "episode-clip.jpg",
};

/**
 * takewon for podcast teams: one real episode opening up to fill the screen, everything it
 * became, how it ran in the app, what a show is judged on, the ready-mades, questions, the form.
 */
export function PodcastPage() {
  return (
    <>
      <HeroScrollExpand
        data-clip="Intro"
        aria-labelledby="uc-title"
        headingId="uc-title"
        height="calc(100svh - 68px - var(--tl-h, 0px))"
        style={{ "--hb-va1-top": "68px" } as CSSProperties}
        title={HERO.title}
        titleStart="One episode."
        titleEnd="Every feed."
        subtitle={HERO.lede}
        actions={
          <>
            <Link className="btn hb-va1-light" href="#early">
              Join the Beta
            </Link>
            <Link className="btn hb-va1-alt" href="#outputs">
              See What It Made
            </Link>
          </>
        }
        topStart={
          <nav aria-label="Breadcrumb" className="flex items-center gap-2">
            <Link href="/use-cases">Use Cases</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Podcast Teams</span>
          </nav>
        }
        topEnd={<span className="max-sm:hidden">What&rsquo;s Appening, episode 8</span>}
        media={<Loop src={`${MEDIA}/episode-clip.mp4`} poster={`${MEDIA}/episode-clip.jpg`} label="What's Appening episode 8: the host and guest on a call" width={1280} height={720} />}
        stamp="EPISODE 8 · 21:47"
        caption={<>&ldquo;You&rsquo;re saying, don&rsquo;t start with coding, start with understanding APIs.&rdquo;</>}
        action={
          <SoundDialog
            title={<>What&rsquo;s Appening, episode 8, from 21:47</>}
            description="The 49 seconds of the episode the page opens on, with sound."
            src={`${MEDIA}/episode-clip.mp4`}
            poster={`${MEDIA}/episode-clip.jpg`}
            label="What's Appening episode 8 from 21:47: the host and guest talk about starting with APIs"
          />
        }
      />

      <section data-clip="Where" aria-labelledby="where-title" className="where-field py-[clamp(56px,8vw,112px)]">
        <div className="wrap">
          <IntegrationHub
            headingId="where-title"
            title="Where your episodes already are"
            description="Episodes come in from where you record and store them. What they become is made for where your listeners are."
            inputs={COMES_IN}
            outputs={MADE_FOR.map((m) => ({ name: m.name, text: m.text, mark: <BrandIcon icon={m.icon} /> }))}
            hub={<BrandMark size={44} />}
          />
        </div>
      </section>

      <div data-clip="Outputs" id="outputs" className="wrap scroll-mt-20 py-[clamp(56px,8vw,112px)]">
        <FeaturesLiveTabs
          aria-labelledby="outputs-title"
          headingId="outputs-title"
          title="One episode, everything that comes out"
          subtitle="All of it made from a 4 minute cut of one real episode, by the ready-mades below, with nobody editing."
          items={OUTPUTS.map((o) => ({
            label: o.tab,
            title: o.name,
            body: o.body,
            mini: <Image src={`${MEDIA}/${MINI[o.id]}`} alt="" width={320} height={200} sizes="160px" />,
            view: <OutputMedia id={o.id} />,
            detail: <LibraryTree open={o.folder} library={EPISODE_LIBRARY} source="Whats Appening Ep 8" />,
            foot: (
              <>
                Made by <b>{o.made}</b>
              </>
            ),
          }))}
        />
      </div>

      <section data-clip="How" id="how" aria-labelledby="how-title" className="bg-[var(--ink)] py-[clamp(64px,9vw,128px)]">
        <div className="wrap">
          <HowItRuns />
        </div>
      </section>

      <section data-clip="Measured" aria-labelledby="measured-title" className="py-[clamp(64px,9vw,128px)]">
        <div className="wrap">
          <h2 id="measured-title" className={`${H2} max-w-[18ch]`}>
            What your show is measured on
          </h2>
          <ul className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {MEASURES.map((m) => {
              const Icon = MEASURE_ICONS[m.title] ?? Timer;
              return (
                <li key={m.title} className="max-w-[34ch] text-[clamp(1.2rem,1.9vw,1.55rem)] leading-[1.3] tracking-[-0.02em] text-pretty">
                  <Icon aria-hidden="true" strokeWidth={1.6} className="mb-4 block size-8 text-[var(--accent)]" />
                  <h3 className="inline font-semibold text-[var(--ink)]">{m.title}.</h3> <span className="text-[var(--mute)]">{m.body}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section data-clip="Ready-mades" id="ready-mades" aria-labelledby="ready-mades-title" className="bg-[var(--panel)] py-[clamp(64px,9vw,128px)]">
        <div className="wrap">
          <h2 id="ready-mades-title" className={`${H2} max-w-[18ch]`}>
            Ready-mades for podcast teams
          </h2>
          <p className={LEDE}>Add one and it runs on every new episode. Each is plain steps you can open and change.</p>
          <ReadyMades media={MEDIA} items={READY_MADES} art={READY_ART} madeFrom="episode 8" />
        </div>
      </section>

      <div data-clip="FAQ" id="faq" className="wrap scroll-mt-20 py-[clamp(64px,9vw,128px)]">
        <FaqSection
          headingId="faq-title"
          title="Questions podcast teams ask"
          subtitle="Anything else, ask us."
          contact={{ label: "Ask a Question", href: "/support" }}
          items={QUESTIONS.map((x) => ({ question: x.q, answer: x.a }))}
        />
      </div>

      <div data-clip="Close">
        <Cta1
          headingId="close-title"
          lead={
            <div className="mx-auto mb-8 flex w-fit [&>*+*]:-ml-3" aria-hidden="true">
              {["host", "guest"].map((n) => (
                <Image key={n} src={`${MEDIA}/${n}.jpg`} alt="" width={120} height={120} className="size-14 rounded-full object-cover ring-4 ring-white" />
              ))}
            </div>
          }
          title="Record the next one. The rest is already set up."
          description="Join the beta and run these on your own episodes."
          primaryAction={{ label: "Join the Beta", href: "#early" }}
          secondaryAction={{ label: "See the Ready-Mades", href: "#ready-mades" }}
        />
      </div>

      <EarlyAccess />
    </>
  );
}
