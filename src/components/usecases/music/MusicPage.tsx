import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { siInstagram, siSpotify, siTiktok, siYoutube } from "simple-icons";
import { Cta1 } from "@/components/ballmac/blocks/cta-1/cta-1";
import {
  DropboxMark,
  GoogleDriveMark,
  OneDriveMark,
} from "@/components/brand/AppLogos";
import { BrandMark } from "@/components/brand/BrandMark";
import { BrandIcon } from "@/components/brand/Logo";
import { FaqSection } from "@/components/hyperblur/faq-section";
import { FeaturesLiveTabs } from "@/components/hyperblur/features-live-tabs";
import { HeroScrollExpand } from "@/components/hyperblur/hero-scroll-expand";
import { EarlyAccess } from "@/components/sections/EarlyAccess";
import {
  type HubApp,
  IntegrationHub,
} from "@/components/uiloft/integration-hub";
import { LibraryTree } from "../template/LibraryTree";
import { ReadyMades } from "../template/ReadyMades";
import { Loop } from "../template/Recording";
import { SoundDialog } from "../template/SoundDialog";
import {
  HERO,
  MEDIA,
  OUTPUTS,
  QUESTIONS,
  READY_ART,
  READY_MADES,
  SONG,
  SONG_LIBRARY,
} from "./music-data";
import { OutputMedia } from "./OutputMedia";

const H2 =
  "font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-balance";
const LEDE =
  "mt-4 max-w-[56ch] text-[clamp(16px,1.4vw,18px)] leading-relaxed text-pretty text-[var(--soft)]";

const COMES_IN: HubApp[] = [
  {
    name: "Dropbox",
    text: "Drop the song in a folder you picked",
    mark: <DropboxMark />,
  },
  {
    name: "Google Drive",
    text: "Drop the song in a folder you picked",
    mark: <GoogleDriveMark />,
  },
  {
    name: "OneDrive",
    text: "Drop the song in a folder you picked",
    mark: <OneDriveMark />,
  },
];

const GOES_OUT: HubApp[] = [
  {
    name: "YouTube",
    mark: <BrandIcon icon={siYoutube} />,
    text: "The release video and the lyric video",
  },
  {
    name: "TikTok",
    mark: <BrandIcon icon={siTiktok} />,
    text: "The teasers and the vertical video",
  },
  {
    name: "Instagram",
    mark: <BrandIcon icon={siInstagram} />,
    text: "The teasers, for Reels",
  },
  {
    name: "Spotify",
    mark: <BrandIcon icon={siSpotify} />,
    text: "The Canvas, to add in Spotify for Artists",
  },
];

/** The still on each output's tab. */
const MINI: Record<string, string> = {
  release: "release.jpg",
  lyric: "lyric-verse.jpg",
  teasers: "teaser-1.jpg",
  canvas: "canvas-video.jpg",
};

/**
 * takewon for music teams: one real song, its cover art and its music video, made into
 * everything a release needs by the music ready-mades.
 */
export function MusicPage() {
  return (
    <>
      <HeroScrollExpand
        data-clip="Intro"
        aria-labelledby="uc-title"
        headingId="uc-title"
        height="calc(100svh - 68px - var(--tl-h, 0px))"
        style={{ "--hb-va1-top": "68px" } as CSSProperties}
        aspect={16 / 9}
        title={HERO.title}
        titleStart="One song."
        titleEnd="Every file."
        subtitle={HERO.lede}
        actions={
          <>
            <Link className="btn hb-va1-light" href="#early">
              Join the Beta
            </Link>
            <Link className="btn hb-va1-alt" href="#outputs">
              See What One Song Became
            </Link>
          </>
        }
        topStart={
          <nav aria-label="Breadcrumb" className="flex items-center gap-2">
            <Link href="/use-cases">Use Cases</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Music</span>
          </nav>
        }
        topEnd={
          <span className="max-sm:hidden">One song, every release file</span>
        }
        media={
          <Loop
            src={`${MEDIA}/hero.mp4`}
            poster={`${MEDIA}/hero.jpg`}
            label="The release video of Real Estate by Stephen Leap: the cover art with a sound wave moving with the song"
            width={1280}
            height={720}
          />
        }
        stamp="STEPHEN LEAP · REAL ESTATE"
        caption={<>The release video, made from the song and its cover art.</>}
        action={
          <SoundDialog
            title={<>Real Estate, the release video</>}
            description="The first 33 seconds of the release video, with sound."
            src={`${MEDIA}/release.mp4`}
            poster={`${MEDIA}/release.jpg`}
            label="The release video: the cover art with a sound wave moving with the song"
          />
        }
      />

      <section
        data-clip="Where"
        aria-labelledby="where-title"
        className="where-field py-[clamp(56px,8vw,112px)]"
      >
        <div className="wrap">
          <IntegrationHub
            headingId="where-title"
            title="From the song to every place it goes"
            description="The song comes in from a folder you picked, or straight from an upload. The files come out ready to add where each one goes. takewon does not post them for you."
            inputs={COMES_IN}
            outputs={GOES_OUT}
            hub={<BrandMark size={44} />}
          />
        </div>
      </section>

      <div
        data-clip="Outputs"
        id="outputs"
        className="wrap scroll-mt-20 py-[clamp(56px,8vw,112px)]"
      >
        <FeaturesLiveTabs
          aria-labelledby="outputs-title"
          headingId="outputs-title"
          title="What one song became"
          subtitle="Stephen Leap's “Real Estate”, its cover art and its music video, run through the ready-mades below."
          items={OUTPUTS.map((o) => ({
            label: o.tab,
            title: o.name,
            body: o.body,
            mini: (
              <Image
                src={`${MEDIA}/${MINI[o.id]}`}
                alt=""
                width={320}
                height={200}
                sizes="160px"
              />
            ),
            view: <OutputMedia id={o.id} />,
            detail: (
              <LibraryTree
                open={o.folder}
                library={SONG_LIBRARY}
                source={SONG}
              />
            ),
            foot: (
              <>
                Made by <b>{o.made}</b>
              </>
            ),
          }))}
        />
      </div>

      <section
        data-clip="Ready-mades"
        id="ready-mades"
        aria-labelledby="ready-mades-title"
        className="bg-[var(--panel)] py-[clamp(64px,9vw,128px)]"
      >
        <div className="wrap">
          <h2 id="ready-mades-title" className={`${H2} max-w-[18ch]`}>
            Ready-mades for music
          </h2>
          <p className={LEDE}>
            Add one and it runs on every new song. Each is plain steps you can
            open and change.
          </p>
          <ReadyMades
            media={MEDIA}
            items={READY_MADES}
            art={READY_ART}
            madeFrom="“Real Estate”"
          />
        </div>
      </section>

      <div
        data-clip="FAQ"
        id="faq"
        className="wrap scroll-mt-20 py-[clamp(64px,9vw,128px)]"
      >
        <FaqSection
          headingId="faq-title"
          title="Questions music teams ask"
          subtitle="Anything else, ask us."
          contact={{ label: "Ask a Question", href: "/support" }}
          items={QUESTIONS.map((x) => ({ question: x.q, answer: x.a }))}
        />
      </div>

      <div data-clip="Close">
        <Cta1
          headingId="close-title"
          title="Finish the song. The rollout is already made."
          description="Join the beta and run these on your next release."
          primaryAction={{ label: "Join the Beta", href: "#early" }}
          secondaryAction={{
            label: "See the Ready-Mades",
            href: "#ready-mades",
          }}
        />
      </div>

      <EarlyAccess />
    </>
  );
}
