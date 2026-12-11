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
import { ShowcaseCursorPreview } from "@/components/hyperblur/showcase-cursor-preview";
import { EarlyAccess } from "@/components/sections/EarlyAccess";
import { type HubApp, IntegrationHub } from "@/components/uiloft/integration-hub";
import { LibraryFiles, OutputMedia } from "./OutputMedia";
import { HowItRuns } from "./HowItRuns";
import { Loop } from "./Recording";
import { SoundDialog } from "./SoundDialog";
import { HERO, MEASURES, MEDIA, OUTPUTS, QUESTIONS, READY_MADES } from "./podcast-data";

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

/** The still on each output's tab, from the same run. */
const MINI: Record<string, string> = {
  episode: "finished-episode.jpg",
  clips: "speaker-clip.jpg",
  teasers: "teaser-15.jpg",
  youtube: "youtube-episode.jpg",
  carousel: "carousel-1.jpg",
  thumbnails: "thumbnail-1.jpg",
  transcript: "episode-clip.jpg",
};

/** Each ready-made's docs page and the real output it makes, playing as you point at it. */
const READY: Record<string, { href: string; video: string; poster: string; alt: string }> = {
  "Podcast Package": { href: "/docs/brand-kits", video: "finished-episode", poster: "finished-episode", alt: "The finished episode opening on the show's intro" },
  "Podcast Master And Transcript": { href: "/docs/automations", video: "episode-clip", poster: "episode-clip", alt: "The host and guest on the episode's call" },
  "Clips That Follow The Speaker": { href: "/docs/steps-and-jobs", video: "speaker-clip", poster: "speaker-clip", alt: "A vertical clip holding on the person talking" },
  "Teasers In Three Lengths": { href: "/docs/captions", video: "teaser-15", poster: "teaser-15", alt: "The 15 second captioned teaser" },
  "Episode To Audio And Transcript": { href: "/docs/library", video: "transcript-clip", poster: "transcript-clip", alt: "The host and guest talking, the part the transcript lines come from" },
  "Episode Video For YouTube": { href: "/docs/triggers", video: "youtube-episode", poster: "youtube-episode", alt: "Cover art with a moving sound wave" },
  "Carousel From A Video": { href: "/docs/brand-kits", video: "carousel-slides", poster: "carousel-1", alt: "The episode's carousel, all 7 slides in turn" },
  "Branded Thumbnails For Finished Videos": { href: "/docs/brand-kits", video: "thumbnails", poster: "thumbnail-1", alt: "The episode's three thumbnails in turn" },
};

/** A ready-made's output: a muted loop that plays only while its row is pointed at. */
function ReadyArt({ name }: { name: string }) {
  const r = READY[name]!;
  return (
    <video
      src={`${MEDIA}/${r.video}.mp4`}
      poster={`${MEDIA}/${r.poster}.jpg`}
      aria-label={r.alt}
      muted
      loop
      playsInline
      preload="none"
    />
  );
}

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
        action={<SoundDialog />}
      />

      <section data-clip="Where" aria-labelledby="where-title" className="bg-[var(--panel)] py-[clamp(56px,8vw,112px)]">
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
            detail: <LibraryFiles folder={o.folder} files={o.files} />,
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
            {MEASURES.map((m) => (
              <li key={m.title} className="max-w-[34ch] text-[clamp(1.2rem,1.9vw,1.55rem)] leading-[1.3] tracking-[-0.02em] text-pretty">
                <h3 className="inline font-semibold text-[var(--ink)]">{m.title}.</h3> <span className="text-[var(--mute)]">{m.body}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-clip="Ready-mades" id="ready-mades" aria-labelledby="ready-mades-title" className="bg-[var(--panel)] py-[clamp(64px,9vw,128px)]">
        <div className="wrap">
          <h2 id="ready-mades-title" className={`${H2} max-w-[18ch]`}>
            Ready-mades for podcast teams
          </h2>
          <p className={LEDE}>Add one and it runs on every new episode. Each is plain steps you can open and change.</p>
          <ShowcaseCursorPreview
            className="mt-12"
            items={READY_MADES.map((r) => ({
              name: r.name,
              line: r.steps.join(" · "),
              meta: `${r.steps.length} ${r.steps.length === 1 ? "step" : "steps"}`,
              href: READY[r.name]!.href,
              art: <ReadyArt name={r.name} />,
            }))}
          />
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
