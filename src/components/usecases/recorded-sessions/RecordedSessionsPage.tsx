import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { siYoutube } from "simple-icons";
import { Cta1 } from "@/components/ballmac/blocks/cta-1/cta-1";
import { DropboxMark, GoogleDriveMark, GoogleMeetMark, OneDriveMark, TeamsMark, ZoomMark } from "@/components/brand/AppLogos";
import { BrandIcon, Logo } from "@/components/brand/Logo";
import { BrandMark } from "@/components/brand/BrandMark";
import { FaqSection } from "@/components/hyperblur/faq-section";
import { FeaturesLiveTabs } from "@/components/hyperblur/features-live-tabs";
import { HeroScrollExpand } from "@/components/hyperblur/hero-scroll-expand";
import { EarlyAccess } from "@/components/sections/EarlyAccess";
import { type HubApp, IntegrationHub } from "@/components/uiloft/integration-hub";
import { BookOpen } from "lucide-react";
import { LibraryTree } from "../template/LibraryTree";
import { ReadyMades } from "../template/ReadyMades";
import { Loop } from "../template/Recording";
import { SoundDialog } from "../template/SoundDialog";
import { HowItRuns } from "./HowItRuns";
import { OutputMedia } from "./OutputMedia";
import { HERO, HOW_SCENES_READY, MEDIA, OUTPUTS, QUESTIONS, READY_ART, READY_MADES, SESSION_LIBRARY, SOURCE } from "./sessions-data";

const H2 = "font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-balance";
const LEDE = "mt-4 max-w-[56ch] text-[clamp(16px,1.4vw,18px)] leading-relaxed text-pretty text-[var(--soft)]";

const COMES_IN: HubApp[] = [
  { name: "Zoom", text: "Cloud recordings come in by themselves", mark: <ZoomMark /> },
  { name: "Google Meet", text: "Meet recordings come in by themselves", mark: <GoogleMeetMark /> },
  { name: "Microsoft Teams", text: "Teams recordings come in by themselves", mark: <TeamsMark /> },
  { name: "Dropbox", text: "Drop a session in a folder you picked", mark: <DropboxMark /> },
  { name: "Google Drive", text: "Drop a session in a folder you picked", mark: <GoogleDriveMark /> },
  { name: "OneDrive", text: "Drop a session in a folder you picked", mark: <OneDriveMark /> },
];

const MADE_FOR: HubApp[] = [
  { name: "YouTube", text: "The replay, its chapters and thumbnail", mark: <BrandIcon icon={siYoutube} /> },
  { name: "LinkedIn", text: "Highlight clips and the carousel", mark: <Logo name="linkedin" /> },
  { name: "Instagram", text: "The carousel, and clips if you pick it", mark: <Logo name="instagram" /> },
  { name: "Your course or replay page", text: "The replay, show notes and transcript", mark: <BookOpen aria-hidden="true" strokeWidth={1.7} /> },
];

/** The still on each output's tab, from the same runs. */
const MINI: Record<string, string> = {
  replay: "session-clip.jpg",
  chapters: "chapters.jpg",
  clips: "clip-2.jpg",
  transcript: "session-clip.jpg",
  carousel: "carousel-1.jpg",
};

/**
 * takewon for anyone who teaches on a call: one real session opening up to fill the screen,
 * everything it became, how it ran in the app, the ready-mades, questions, the form.
 */
export function RecordedSessionsPage() {
  return (
    <>
      <HeroScrollExpand
        data-clip="Intro"
        aria-labelledby="uc-title"
        headingId="uc-title"
        height="calc(100svh - 68px - var(--tl-h, 0px))"
        style={{ "--hb-va1-top": "68px" } as CSSProperties}
        aspect={1152 / 720}
        title={HERO.title}
        titleStart="Every session."
        titleEnd="Every clip."
        subtitle={HERO.lede}
        actions={
          <>
            <Link className="btn hb-va1-light" href="#early">
              Join the Beta
            </Link>
            <Link className="btn hb-va1-alt" href="#outputs">
              See What One Session Became
            </Link>
          </>
        }
        topStart={
          <nav aria-label="Breadcrumb" className="flex items-center gap-2">
            <Link href="/use-cases">Use Cases</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Recorded Sessions</span>
          </nav>
        }
        topEnd={<span className="max-sm:hidden">Day 8 of 30, a live Claude Code session</span>}
        media={<Loop src={`${MEDIA}/session-clip.mp4`} poster={`${MEDIA}/session-clip.jpg`} label="The session's screen share: Remotion previewing an animation, the teacher's camera in the corner" width={1152} height={720} />}
        stamp="DAY 8 · 18:18"
        caption={<>&ldquo;You definitely have to be super specific in what&rsquo;s not happening.&rdquo;</>}
        action={
          <SoundDialog
            title={<>Day 8, from 18:18</>}
            description="The 46 seconds of the session the page opens on, with sound."
            src={`${MEDIA}/session-clip.mp4`}
            poster={`${MEDIA}/session-clip.jpg`}
            label="Day 8 from 18:18: the teacher explains being specific with Claude Code over a Remotion preview"
          />
        }
      />

      <section data-clip="Where" aria-labelledby="where-title" className="where-field py-[clamp(56px,8vw,112px)]">
        <div className="wrap">
          <IntegrationHub
            headingId="where-title"
            title="Where your sessions already are"
            description="Sessions come in from where you teach and store them. What they become is made for where your students and followers are."
            inputs={COMES_IN}
            outputs={MADE_FOR}
            hub={<BrandMark size={44} />}
          />
        </div>
      </section>

      <div data-clip="Outputs" id="outputs" className="wrap scroll-mt-20 py-[clamp(56px,8vw,112px)]">
        <FeaturesLiveTabs
          aria-labelledby="outputs-title"
          headingId="outputs-title"
          title="What one session became"
          subtitle="All of it made from one real 66 minute teaching call, by the ready-mades below, with nobody editing."
          items={OUTPUTS.map((o) => ({
            label: o.tab,
            title: o.name,
            body: o.body,
            mini: <Image src={`${MEDIA}/${MINI[o.id]}`} alt="" width={320} height={200} sizes="160px" />,
            view: <OutputMedia id={o.id} />,
            detail: <LibraryTree open={o.folder} library={SESSION_LIBRARY} source={SOURCE} />,
            foot: (
              <>
                Made by <b>{o.made}</b>
              </>
            ),
          }))}
        />
      </div>

      {HOW_SCENES_READY && <section data-clip="How" id="how" aria-labelledby="how-title" className="bg-[var(--ink)] py-[clamp(64px,9vw,128px)]">
        <div className="wrap">
          <HowItRuns />
        </div>
      </section>}

      <section data-clip="Ready-mades" id="ready-mades" aria-labelledby="ready-mades-title" className="bg-[var(--panel)] py-[clamp(64px,9vw,128px)]">
        <div className="wrap">
          <h2 id="ready-mades-title" className={`${H2} max-w-[18ch]`}>
            Ready-mades for recorded sessions
          </h2>
          <p className={LEDE}>Add one and it runs on every new session. Each is plain steps you can open and change.</p>
          <ReadyMades media={MEDIA} items={READY_MADES} art={READY_ART} madeFrom="day 8" />
        </div>
      </section>

      <div data-clip="FAQ" id="faq" className="wrap scroll-mt-20 py-[clamp(64px,9vw,128px)]">
        <FaqSection
          headingId="faq-title"
          title="Questions people who teach ask"
          subtitle="Anything else, ask us."
          contact={{ label: "Ask a Question", href: "/support" }}
          items={QUESTIONS.map((x) => ({ question: x.q, answer: x.a }))}
        />
      </div>

      <div data-clip="Close">
        <Cta1
          headingId="close-title"
          lead={
            <div className="mx-auto mb-8 w-fit" aria-hidden="true">
              <Image src={`${MEDIA}/teacher.jpg`} alt="" width={120} height={120} className="size-14 rounded-full object-cover ring-4 ring-white" />
            </div>
          }
          title="Teach the next one. The rest is already set up."
          description="Join the beta and run these on your own sessions."
          primaryAction={{ label: "Join the Beta", href: "#early" }}
          secondaryAction={{ label: "See the Ready-Mades", href: "#ready-mades" }}
        />
      </div>

      <EarlyAccess />
    </>
  );
}
