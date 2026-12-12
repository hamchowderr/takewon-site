import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Cta1 } from "@/components/ballmac/blocks/cta-1/cta-1";
import { DropboxMark, GoogleDriveMark, OneDriveMark, SlackMark, TelegramMark } from "@/components/brand/AppLogos";
import { BrandMark } from "@/components/brand/BrandMark";
import { Logo } from "@/components/brand/Logo";
import { FaqSection } from "@/components/hyperblur/faq-section";
import { FeaturesLiveTabs } from "@/components/hyperblur/features-live-tabs";
import { HeroScrollExpand } from "@/components/hyperblur/hero-scroll-expand";
import { EarlyAccess } from "@/components/sections/EarlyAccess";
import { type HubApp, IntegrationHub } from "@/components/uiloft/integration-hub";
import { LibraryTree } from "../template/LibraryTree";
import { ReadyMades } from "../template/ReadyMades";
import { Loop } from "../template/Recording";
import { SoundDialog } from "../template/SoundDialog";
import { CLIENT, DELIVERY, HERO, MEDIA, OUTPUTS, QUESTIONS, READY_ART, READY_MADES } from "./agencies-data";
import { OutputMedia } from "./OutputMedia";

const H2 = "font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-balance";
const LEDE = "mt-4 max-w-[56ch] text-[clamp(16px,1.4vw,18px)] leading-relaxed text-pretty text-[var(--soft)]";

const COMES_IN: HubApp[] = [
  { name: "Dropbox", text: "A client drops footage in their folder", mark: <DropboxMark /> },
  { name: "Google Drive", text: "A client drops footage in their folder", mark: <GoogleDriveMark /> },
  { name: "OneDrive", text: "A client drops footage in their folder", mark: <OneDriveMark /> },
];

const GOES_OUT: HubApp[] = [
  { name: "Premiere Pro", text: "Open a run as a timeline", mark: <Logo name="premiere" /> },
  { name: "DaVinci Resolve", text: "Open a run as a timeline", mark: <Logo name="resolve" /> },
  { name: "Final Cut Pro", text: "Open a run as a timeline", mark: <Logo name="finalcut" /> },
  { name: "CapCut", text: "The finished clips, as footage", mark: <Logo name="capcut" /> },
  { name: "Slack", text: "Review comments both ways", mark: <SlackMark /> },
  { name: "Telegram", text: "Approve right in the chat", mark: <TelegramMark /> },
];

/** The still on each output's tab. */
const MINI: Record<string, string> = {
  clips: "wa-clip-1.jpg",
  approval: "portal.jpg",
  editor: "editor.jpg",
  board: "board.jpg",
  delivered: "delivered.jpg",
};

/**
 * takewon for editing agencies: two real clients, each in its own brand, from upload to the
 * client's yes and their delivery folder.
 */
export function AgenciesPage() {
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
        titleStart="Every client."
        titleEnd="Their brand."
        subtitle={HERO.lede}
        actions={
          <>
            <Link className="btn hb-va1-light" href="#early">
              Join the Beta
            </Link>
            <Link className="btn hb-va1-alt" href="#outputs">
              See One Client&rsquo;s Week
            </Link>
          </>
        }
        topStart={
          <nav aria-label="Breadcrumb" className="flex items-center gap-2">
            <Link href="/use-cases">Use Cases</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Agencies</span>
          </nav>
        }
        topEnd={<span className="max-sm:hidden">Two clients, two brands</span>}
        media={<Loop src={`${MEDIA}/hero.mp4`} poster={`${MEDIA}/hero.jpg`} label="Two clips side by side: one from What's Appening with the show's logo, one from the AI Cafe talk with the KINN logo, each captioned" width={1280} height={720} />}
        stamp="WHAT'S APPENING · AI CAFE"
        caption={<>The same automations, in each client&rsquo;s brand.</>}
        action={
          <SoundDialog
            title={<>What&rsquo;s Appening, clip 1</>}
            description="One of the client's branded clips, with sound."
            src={`${MEDIA}/wa-clip-1.mp4`}
            poster={`${MEDIA}/wa-clip-1.jpg`}
            label="A What's Appening clip with the show's logo, ending on its card"
          />
        }
      />

      <section data-clip="Where" aria-labelledby="where-title" className="where-field py-[clamp(56px,8vw,112px)]">
        <div className="wrap">
          <IntegrationHub
            headingId="where-title"
            title="Where your clients and editors already are"
            description="Footage comes in from each client's own folder. The work goes to your editors' tools and your team's chat."
            inputs={COMES_IN}
            outputs={GOES_OUT}
            hub={<BrandMark size={44} />}
          />
        </div>
      </section>

      <div data-clip="Outputs" id="outputs" className="wrap scroll-mt-20 py-[clamp(56px,8vw,112px)]">
        <FeaturesLiveTabs
          aria-labelledby="outputs-title"
          headingId="outputs-title"
          title="What one client's week became"
          subtitle="Made for two real clients by the ready-mades below, each with its own brand kit, then approved in the client's portal."
          items={OUTPUTS.map((o) => ({
            label: o.tab,
            title: o.name,
            body: o.body,
            mini: <Image src={`${MEDIA}/${MINI[o.id]}`} alt="" width={320} height={200} sizes="160px" />,
            view: <OutputMedia id={o.id} />,
            detail: <LibraryTree open={o.folder} library={DELIVERY} source={CLIENT} />,
            foot: (
              <>
                Made by <b>{o.made}</b>
              </>
            ),
          }))}
        />
      </div>

      <section data-clip="Ready-mades" id="ready-mades" aria-labelledby="ready-mades-title" className="bg-[var(--panel)] py-[clamp(64px,9vw,128px)]">
        <div className="wrap">
          <h2 id="ready-mades-title" className={`${H2} max-w-[18ch]`}>
            Ready-mades for agencies
          </h2>
          <p className={LEDE}>Add one for a client and it runs on every new upload of theirs, in their brand. Each is plain steps you can open and change.</p>
          <ReadyMades media={MEDIA} items={READY_MADES} art={READY_ART} madeFrom="the clients' recordings" />
        </div>
      </section>

      <div data-clip="FAQ" id="faq" className="wrap scroll-mt-20 py-[clamp(64px,9vw,128px)]">
        <FaqSection
          headingId="faq-title"
          title="Questions agencies ask"
          subtitle="Anything else, ask us."
          contact={{ label: "Ask a Question", href: "/support" }}
          items={QUESTIONS.map((x) => ({ question: x.q, answer: x.a }))}
        />
      </div>

      <div data-clip="Close">
        <Cta1
          headingId="close-title"
          title="Sign the next client. Their clips come out in their brand."
          description="Join the beta and run these for your own clients."
          primaryAction={{ label: "Join the Beta", href: "#early" }}
          secondaryAction={{ label: "See the Ready-Mades", href: "#ready-mades" }}
        />
      </div>

      <EarlyAccess />
    </>
  );
}
