import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { siFacebook, siInstagram, siTiktok, siYoutube } from "simple-icons";
import { Cta1 } from "@/components/ballmac/blocks/cta-1/cta-1";
import { DropboxMark, GoogleDriveMark, OneDriveMark } from "@/components/brand/AppLogos";
import { BrandMark } from "@/components/brand/BrandMark";
import { BrandIcon } from "@/components/brand/Logo";
import { FaqSection } from "@/components/hyperblur/faq-section";
import { FeaturesLiveTabs } from "@/components/hyperblur/features-live-tabs";
import { HeroScrollExpand } from "@/components/hyperblur/hero-scroll-expand";
import { EarlyAccess } from "@/components/sections/EarlyAccess";
import { type HubApp, IntegrationHub } from "@/components/uiloft/integration-hub";
import { Loop } from "../template/Recording";
import { SoundDialog } from "../template/SoundDialog";
import { BUILT, EDITS, HERO, KNOWN, MEDIA, QUESTIONS, RECORDING } from "./editing-ai-data";
import { BuiltAsk, Command, EditMedia, KnownMedia } from "./OutputMedia";

const COMES_IN: HubApp[] = [
  { name: "Dropbox", text: "Drop the video in a folder you picked", mark: <DropboxMark /> },
  { name: "Google Drive", text: "Drop the video in a folder you picked", mark: <GoogleDriveMark /> },
  { name: "OneDrive", text: "Drop the video in a folder you picked", mark: <OneDriveMark /> },
];

const GOES_OUT: HubApp[] = [
  { name: "YouTube", mark: <BrandIcon icon={siYoutube} />, text: "Shorts and full videos, edited your way" },
  { name: "TikTok", mark: <BrandIcon icon={siTiktok} />, text: "Vertical and square edits" },
  { name: "Instagram", mark: <BrandIcon icon={siInstagram} />, text: "Reels and square posts" },
  { name: "Facebook", mark: <BrandIcon icon={siFacebook} />, text: "Reels and full videos" },
];

const TALK_LABEL =
  "A guest at a live talk explains the agent: the AI knows hundreds of video commands, builds the exact one you want, and writes a new one when you say red instead of green";

const mini = (src: string) => <Image src={src} alt="" width={320} height={200} sizes="160px" />;

/**
 * takewon for editing with AI: an agent that knows the video library's commands, writes the one
 * you ask for, saves it as a step and puts it in an automation, and knows your team while it works.
 */
export function EditingAiPage() {
  const edits = [
    ...EDITS.map((e) => ({
      label: e.tab,
      title: e.name,
      body: e.body,
      mini: mini(`${MEDIA}/${e.id}.jpg`),
      view: <EditMedia id={e.id} />,
      detail: <Command ask={e.ask} command={e.command} step={e.step} reused={e.reused} />,
      foot: (
        <>
          Run on <b>{RECORDING}</b>, 0:49 to 0:59
        </>
      ),
    })),
    {
      label: "Into an Automation",
      title: "Saved Into an Automation",
      body: "Any saved edit can go in an automation. This one keeps the first 30 seconds of every new upload, then mirrors it in black and white.",
      mini: mini(`${MEDIA}/chat-built.jpg`),
      view: <EditMedia id="built" />,
      detail: <BuiltAsk />,
      foot: (
        <>
          Built by the agent as <b>{BUILT}</b>
        </>
      ),
    },
  ];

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
        titleStart="Say the edit."
        titleEnd="It writes it."
        subtitle={HERO.lede}
        actions={
          <>
            <Link className="btn hb-va1-light" href="#early">
              Join the Beta
            </Link>
            <SoundDialog
              title="From a live talk"
              description={TALK_LABEL}
              src={`${MEDIA}/talk.mp4`}
              poster={`${MEDIA}/talk.jpg`}
              label={TALK_LABEL}
            />
          </>
        }
        topStart={
          <nav aria-label="Breadcrumb" className="flex items-center gap-2">
            <Link href="/use-cases">Use Cases</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Editing With AI</span>
          </nav>
        }
        topEnd={<span className="max-sm:hidden">Hundreds of commands, in plain words</span>}
        media={<Loop src={`${MEDIA}/talk.mp4`} poster={`${MEDIA}/talk.jpg`} label={TALK_LABEL} width={1280} height={720} />}
        stamp="LIVE TALK · HOW IT WORKS"
        caption={<>Asked at a live talk. Answered from the room.</>}
      />

      <div data-clip="Edits" id="edits" className="wrap scroll-mt-20 py-[clamp(56px,8vw,112px)]">
        <FeaturesLiveTabs
          aria-labelledby="edits-title"
          headingId="edits-title"
          title="Say it. It writes the command."
          subtitle="Real asks typed to the agent, the command it wrote for each, and that command run on a talk to camera."
          items={edits}
        />
      </div>

      <section data-clip="Where" aria-labelledby="where-title" className="where-field py-[clamp(56px,8vw,112px)]">
        <div className="wrap">
          <IntegrationHub
            headingId="where-title"
            title="Saved once, run on every video"
            description="New videos come in from a folder you picked, or straight from an upload. Your saved edits run on each one with no AI, and the files come out ready to post. takewon does not post them for you."
            inputs={COMES_IN}
            outputs={GOES_OUT}
            hub={<BrandMark size={44} />}
          />
        </div>
      </section>

      <section data-clip="Knows" id="knows" aria-labelledby="knows-title" className="bg-[var(--panel)] py-[clamp(64px,9vw,128px)]">
        <div className="wrap">
          <FeaturesLiveTabs
            headingId="knows-title"
            title="It knows you and your team"
            subtitle="Your rules, your business, your clients and how far it may go on its own. Set once, used in every chat."
            items={KNOWN.map((k) => ({
              label: k.tab,
              title: k.name,
              body: k.body,
              mini: mini(`${MEDIA}/${k.image}`),
              view: <KnownMedia id={k.id} />,
              foot: (
                <>
                  From <b>{k.where}</b>
                </>
              ),
            }))}
          />
        </div>
      </section>

      <div data-clip="FAQ" id="faq" className="wrap scroll-mt-20 py-[clamp(64px,9vw,128px)]">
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
          title="Say the edit. Keep it forever."
          description="Join the beta and tell the agent how you edit."
          primaryAction={{ label: "Join the Beta", href: "#early" }}
          secondaryAction={{ label: "See the Edits", href: "#edits" }}
        />
      </div>

      <EarlyAccess />
    </>
  );
}
