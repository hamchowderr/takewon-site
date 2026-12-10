import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { siApplepodcasts, siInstagram, siSpotify, siTiktok, siYoutube } from "simple-icons";
import { Cta1 } from "@/components/ballmac/blocks/cta-1/cta-1";
import { DropboxMark, GoogleDriveMark, GoogleMeetMark, OneDriveMark, TeamsMark, ZoomMark } from "@/components/brand/AppLogos";
import { BrandIcon } from "@/components/brand/Logo";
import { FaqSection } from "@/components/hyperblur/faq-section";
import { FeaturesLiveTabs } from "@/components/hyperblur/features-live-tabs";
import { HeroScrollExpand } from "@/components/hyperblur/hero-scroll-expand";
import { ShowcaseCursorPreview } from "@/components/hyperblur/showcase-cursor-preview";
import { EarlyAccess } from "@/components/sections/EarlyAccess";
import { OutputMedia } from "./OutputMedia";
import { HowItRuns } from "./HowItRuns";
import { Loop } from "./Recording";
import { SoundDialog } from "./SoundDialog";
import { HERO, MEASURES, MEDIA, OUTPUTS, POINTS, QUESTIONS, READY_MADES } from "./podcast-data";

const H2 = "font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-balance";
const LEDE = "mt-4 max-w-[56ch] text-[clamp(16px,1.4vw,18px)] leading-relaxed text-pretty text-[var(--soft)]";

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

/** Each ready-made's docs page and the real output it makes, shown as you point at it. */
const READY: Record<string, { href: string; art: string; alt: string }> = {
  "Podcast Package": { href: "/docs/brand-kits", art: "finished-episode.jpg", alt: "The finished episode opening on the show's intro" },
  "Podcast Master And Transcript": { href: "/docs/automations", art: "episode-clip.jpg", alt: "The host and guest on the episode's call" },
  "Clips That Follow The Speaker": { href: "/docs/steps-and-jobs", art: "speaker-clip.jpg", alt: "A vertical clip holding on the person talking" },
  "Teasers In Three Lengths": { href: "/docs/captions", art: "teaser-15.jpg", alt: "The 15 second captioned teaser" },
  "Episode To Audio And Transcript": { href: "/docs/library", art: "host.jpg", alt: "The host of the show on the call" },
  "Episode Video For YouTube": { href: "/docs/triggers", art: "youtube-episode.jpg", alt: "Cover art with a moving sound wave" },
  "Carousel From A Video": { href: "/docs/brand-kits", art: "carousel-1.jpg", alt: "The first slide of the episode's carousel" },
  "Branded Thumbnails For Finished Videos": { href: "/docs/brand-kits", art: "thumbnail-1.jpg", alt: "A thumbnail with the host beside the episode's name" },
};

function Logos({ label, items }: { label: string; items: { name: string; mark: ReactNode }[] }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
      <h3 className="shrink-0 text-[14px] font-semibold text-[var(--mute)] sm:w-[7.5rem]">{label}</h3>
      <ul className="flex flex-wrap items-center gap-x-6 gap-y-3" aria-label={label}>
        {items.map((it) => (
          <li key={it.name} className="flex items-center gap-2 text-[15px] text-[var(--ink)] [&_svg]:size-5">
            {it.mark}
            {it.name}
          </li>
        ))}
      </ul>
    </div>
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

      <section data-clip="Where" aria-labelledby="where-title" className="py-[clamp(56px,8vw,112px)]">
        <div className="wrap">
          <h2 id="where-title" className={`${H2} max-w-[20ch]`}>
            Where your episodes already are
          </h2>
          <div className="mt-10 flex flex-col gap-6 border-y border-[var(--line)] py-8">
            <Logos label="Comes in from" items={COMES_IN} />
            <Logos label="Made for" items={MADE_FOR.map((m) => ({ name: m.name, mark: <BrandIcon icon={m.icon} /> }))} />
          </div>
          <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
            {POINTS.map((p) => (
              <li key={p.title}>
                <h3 className="text-[17px] font-semibold tracking-[-0.01em] text-[var(--ink)]">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[var(--soft)]">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div data-clip="Outputs" id="outputs" className="wrap scroll-mt-20 pb-[clamp(56px,8vw,112px)]">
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
            cardLabel="Read how it works"
            items={READY_MADES.map((r) => ({
              name: r.name,
              line: r.steps.join(" · "),
              meta: `${r.steps.length} ${r.steps.length === 1 ? "step" : "steps"}`,
              href: READY[r.name]!.href,
              art: <Image src={`${MEDIA}/${READY[r.name]!.art}`} alt={READY[r.name]!.alt} width={640} height={400} sizes="320px" />,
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
