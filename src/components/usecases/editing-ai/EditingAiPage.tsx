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
import {
  HERO,
  LIBRARY,
  MEDIA,
  OUTPUTS,
  QUESTIONS,
  READY_ART,
  READY_MADES,
  RECORDING,
} from "./editing-ai-data";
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
  ask: "ask.jpg",
  built: "built.png",
  clean: "clean.jpg",
  clips: "clip-1.jpg",
};

/**
 * takewon for editing with AI: one request typed to the agent, the automation it built from plain
 * steps, and that automation's test run on a real talk to camera.
 */
export function EditingAiPage() {
  return (
    <>
      <HeroScrollExpand
        data-clip="Intro"
        aria-labelledby="uc-title"
        headingId="uc-title"
        height="calc(100svh - 68px - var(--tl-h, 0px))"
        style={{ "--hb-va1-top": "68px" } as CSSProperties}
        aspect={16 / 10}
        title={HERO.title}
        titleStart="Ask once."
        titleEnd="Every time."
        subtitle={HERO.lede}
        actions={
          <>
            <Link className="btn hb-va1-light" href="#early">
              Join the Beta
            </Link>
            <Link className="btn hb-va1-alt" href="#outputs">
              See What the Agent Built
            </Link>
          </>
        }
        topStart={
          <nav aria-label="Breadcrumb" className="flex items-center gap-2">
            <Link href="/use-cases">Use Cases</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Editing With AI</span>
          </nav>
        }
        topEnd={
          <span className="max-sm:hidden">Described once, run on every recording</span>
        }
        media={
          <Loop
            src={`${MEDIA}/hero.mp4`}
            poster={`${MEDIA}/hero.jpg`}
            label="The agent in the app: a request typed once, the automation built and tested on a recording"
            width={1600}
            height={1000}
          />
        }
        stamp="THE AGENT · ONE REQUEST"
        caption={<>One request. The agent built it and tested it.</>}
      />

      <section
        data-clip="Where"
        aria-labelledby="where-title"
        className="where-field py-[clamp(56px,8vw,112px)]"
      >
        <div className="wrap">
          <IntegrationHub
            headingId="where-title"
            title="Set up once, then every recording"
            description="New recordings come in from a folder you picked, or straight from an upload. The automation the agent built runs on each one, and the clips come out ready to post. takewon does not post them for you."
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
          title="What one request built"
          subtitle="One message to the agent, the automation it made, and its test on a talk to camera at a Claude event."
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
            Or start from a ready-made
          </h2>
          <p className={LEDE}>
            Add one and ask the agent to change it to the way you edit. Each is
            plain steps that run on every new video.
          </p>
          <ReadyMades
            media="/media"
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
          title="Questions about editing with AI"
          subtitle="Anything else, ask us."
          contact={{ label: "Ask a Question", href: "/support" }}
          items={QUESTIONS.map((x) => ({ question: x.q, answer: x.a }))}
        />
      </div>

      <div data-clip="Close">
        <Cta1
          headingId="close-title"
          title="Describe it once. Never set it up again."
          description="Join the beta and tell the agent how you edit."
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
