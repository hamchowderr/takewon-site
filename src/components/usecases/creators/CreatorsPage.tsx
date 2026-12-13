import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { siFacebook, siInstagram, siTiktok, siYoutube } from "simple-icons";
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
  LIBRARY,
  MEDIA,
  OUTPUTS,
  QUESTIONS,
  READY_ART,
  READY_MADES,
  RECORDING,
} from "./creators-data";
import { OutputMedia } from "./OutputMedia";

const H2 =
  "font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-balance";
const LEDE =
  "mt-4 max-w-[56ch] text-[clamp(16px,1.4vw,18px)] leading-relaxed text-pretty text-[var(--soft)]";

const COMES_IN: HubApp[] = [
  {
    name: "Dropbox",
    text: "Drop the video in a folder you picked",
    mark: <DropboxMark />,
  },
  {
    name: "Google Drive",
    text: "Drop the video in a folder you picked",
    mark: <GoogleDriveMark />,
  },
  {
    name: "OneDrive",
    text: "Drop the video in a folder you picked",
    mark: <OneDriveMark />,
  },
];

const GOES_OUT: HubApp[] = [
  {
    name: "YouTube",
    mark: <BrandIcon icon={siYoutube} />,
    text: "The vertical clips for Shorts, and the full talk",
  },
  {
    name: "TikTok",
    mark: <BrandIcon icon={siTiktok} />,
    text: "The vertical clips",
  },
  {
    name: "Instagram",
    mark: <BrandIcon icon={siInstagram} />,
    text: "The vertical clips, for Reels",
  },
  {
    name: "Facebook",
    mark: <BrandIcon icon={siFacebook} />,
    text: "The vertical clips for Reels, and the full talk",
  },
];

/** The still on each output's tab. */
const MINI: Record<string, string> = {
  clips: "clip-1.jpg",
  openings: "opening-2.jpg",
  broll: "broll.jpg",
  clean: "clean.jpg",
};

/**
 * takewon for creators: one real talk to camera made into clips, opening tests, cutaways and a
 * cleaned-up cut by the creator ready-mades.
 */
export function CreatorsPage() {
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
        titleStart="One video."
        titleEnd="Every post."
        subtitle={HERO.lede}
        actions={
          <>
            <Link className="btn hb-va1-light" href="#early">
              Join the Beta
            </Link>
            <Link className="btn hb-va1-alt" href="#outputs">
              See What One Video Became
            </Link>
          </>
        }
        topStart={
          <nav aria-label="Breadcrumb" className="flex items-center gap-2">
            <Link href="/use-cases">Use Cases</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Creators</span>
          </nav>
        }
        topEnd={
          <span className="max-sm:hidden">One talk to camera, every post</span>
        }
        media={
          <Loop
            src={`${MEDIA}/hero.mp4`}
            poster={`${MEDIA}/hero.jpg`}
            label="The talk to camera it started from: Chowderr at a Claude event, speaking into a microphone"
            width={1280}
            height={720}
          />
        }
        stamp="CHOWDERR · CLAUDE EVENT"
        caption={<>The recording it started from: one talk to camera, 3:55 in 4K.</>}
        action={
          <SoundDialog
            title={<>The talk to camera</>}
            description="A part of the recording, with sound."
            src={`${MEDIA}/interview.mp4`}
            poster={`${MEDIA}/interview.jpg`}
            label="Chowderr talking to camera at a Claude event"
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
            title="From one recording to every feed"
            description="The video comes in from a folder you picked, or straight from an upload. The files come out ready to post where each one goes. takewon does not post them for you."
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
          title="What one video became"
          subtitle="One talk to camera at a Claude event, run through the ready-mades below."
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
                library={LIBRARY}
                source={RECORDING}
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
            Ready-mades for creators
          </h2>
          <p className={LEDE}>
            Add one and it runs on every new video. Each is plain steps you can
            open and change.
          </p>
          <ReadyMades
            media={MEDIA}
            items={READY_MADES}
            art={READY_ART}
            madeFrom="the talk"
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
          title="Questions creators ask"
          subtitle="Anything else, ask us."
          contact={{ label: "Ask a Question", href: "/support" }}
          items={QUESTIONS.map((x) => ({ question: x.q, answer: x.a }))}
        />
      </div>

      <div data-clip="Close">
        <Cta1
          headingId="close-title"
          title="Record once. The posts are already made."
          description="Join the beta and run these on your next video."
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
