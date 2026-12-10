"use client";

import { Coins, Download, FileVideo, MousePointer2 } from "lucide-react";
import { useInView, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { siClaude } from "simple-icons";
import { BrandIcon } from "@/components/brand/Logo";
import { SPLIT_RECORDING } from "@/components/sections/SplitScene";

/** Where each cut falls in the recording, as a share of its length. */
const CUTS = [42, 118, 160].map((s) => ({
  at: s / SPLIT_RECORDING.seconds,
  label: `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`,
}));
const VIDEOS = [
  "/media/split/tiktok.jpg",
  "/media/split/youtube.jpg",
  "/media/split/facebook.jpg",
];

function Mark() {
  return (
    <span
      className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white shadow-[0_0_0_1px_rgba(11,11,18,.08)] [&_svg]:size-3.5"
      aria-hidden="true"
    >
      <BrandIcon icon={siClaude} />
    </span>
  );
}

/** One step of a scene: hidden until the scene is on screen, then in, one after another. */
function Step({
  on,
  i,
  children,
  className = "",
  as: Tag = "div",
}: {
  on: boolean;
  i: number;
  children: ReactNode;
  className?: string;
  as?: "div" | "li";
}) {
  return (
    <Tag
      className={`transition-[opacity,translate] duration-500 ease-out ${on ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0"} ${className}`}
      style={{ transitionDelay: on ? `${i * 450}ms` : "0ms" }}
    >
      {children}
    </Tag>
  );
}

function Scene({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="relative h-[236px] overflow-hidden rounded-2xl bg-white p-4 shadow-[0_0_0_1px_rgba(11,11,18,.06),0_1px_2px_rgba(11,11,18,.04),0_16px_40px_-16px_rgba(11,11,18,.16)]"
    >
      {children}
    </div>
  );
}

/** The plan in the AI app, then the same cuts made again by hand on the editor's timeline. */
function TwoApps({ on }: { on: boolean }) {
  return (
    <Scene label="An AI app writes the cuts, then you make the same cuts again by hand in your editor">
      <Step on={on} i={0} className="flex items-start gap-2">
        <Mark />
        <p className="rounded-2xl rounded-tl-sm bg-[var(--accent-soft)] px-3 py-2 text-[13px] leading-snug text-[var(--ink)]">
          Cut at {CUTS.map((c) => c.label).join(", ")}, then add captions.
        </p>
      </Step>
      <Step on={on} i={1} className="mt-5">
        <div className="flex items-center justify-between font-mono text-[11px] text-[var(--mute)]">
          <span>Your editor</span>
          <span>00:03:07</span>
        </div>
        <div className="relative mt-1.5">
          <div
            className="h-[76px] rounded-lg bg-[length:auto_100%] bg-repeat-x"
            style={{ backgroundImage: `url(${SPLIT_RECORDING.film})` }}
          />
          {CUTS.map((c, i) => (
            <span
              key={c.label}
              className={`absolute -top-1.5 -bottom-1.5 w-0.5 rounded-full bg-[#e5484d] transition-opacity duration-300 ${on ? "opacity-100" : "opacity-0"}`}
              style={{
                left: `${c.at * 100}%`,
                transitionDelay: on ? `${1400 + i * 700}ms` : "0ms",
              }}
            ></span>
          ))}
          <MousePointer2
            className={`absolute top-12 size-5 fill-white text-[var(--ink)] transition-[left] duration-700 ease-in-out`}
            style={{
              left: `calc(${(on ? CUTS[2]!.at : CUTS[0]!.at) * 100}% + 2px)`,
              transitionDelay: on ? "1400ms" : "0ms",
              transitionDuration: on ? "1400ms" : "0ms",
            }}
            aria-hidden="true"
          />
        </div>
        <p className="mt-5 text-[12.5px] text-[var(--soft)]">
          The same three cuts, made again by hand.
        </p>
      </Step>
    </Scene>
  );
}

/** The AI app asks you to paste in what takewon already has. */
function CantSee({ on }: { on: boolean }) {
  return (
    <Scene label="The AI app can't see your uploads, so it asks you to paste the transcript in">
      <div className="flex flex-col gap-2.5">
        <Step on={on} i={0} className="ml-auto max-w-[85%]">
          <p className="rounded-2xl rounded-tr-sm bg-[var(--ink)] px-3 py-2 text-[13px] leading-snug text-white">
            Make clips from yesterday&rsquo;s podcast.
          </p>
        </Step>
        <Step on={on} i={1} className="flex max-w-[92%] items-start gap-2">
          <Mark />
          <p className="rounded-2xl rounded-tl-sm bg-[var(--accent-soft)] px-3 py-2 text-[13px] leading-snug text-[var(--ink)]">
            I can&rsquo;t see your uploads. Paste the transcript and tell me
            which video.
          </p>
        </Step>
        <Step on={on} i={2} className="ml-auto w-[80%]">
          <div className="rounded-2xl rounded-tr-sm bg-[var(--ink)] px-3 py-2 font-mono text-[10.5px] leading-[1.6] text-white/80 [mask-image:linear-gradient(to_bottom,#000_45%,transparent)]">
            <p>[00:00:12] So the first thing we did</p>
            <p>[00:00:16] was move the whole team over</p>
            <p>[00:00:21] and honestly it took a while</p>
            <p>[00:00:25] because nobody had the files</p>
          </div>
        </Step>
      </div>
    </Scene>
  );
}

/** Every video asks the AI again, and every cut spends tokens again. */
function Tokens({
  on,
  label = "Each video goes back to the AI app, and every cut on every video spends tokens",
  spent = "Tokens spent",
}: {
  on: boolean;
  label?: string;
  spent?: string;
}) {
  return (
    <Scene label={label}>
      <ul className="flex flex-col gap-3">
        {VIDEOS.map((src, v) => (
          <li key={src} className="flex items-center gap-3">
            <Image
              src={src}
              alt=""
              width={30}
              height={52}
              className="h-[44px] w-[26px] rounded-md object-cover"
              aria-hidden="true"
            />
            <span className="flex-1 text-[13px] text-[var(--soft)]">
              Video {v + 1}
            </span>
            <span className="flex gap-1.5">
              {CUTS.map((c, i) => (
                <Coins
                  key={c.label}
                  className={`size-5 text-[#d97706] transition-[opacity,scale] duration-300 ${on ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
                  style={{
                    transitionDelay: on ? `${(v * 3 + i) * 220}ms` : "0ms",
                  }}
                  aria-hidden="true"
                />
              ))}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-5">
        <div className="flex justify-between text-[11.5px] text-[var(--mute)]">
          <span>{spent}</span>
          <span>and the next video</span>
        </div>
        <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[#fdf3e2]">
          <div
            className="h-full rounded-full bg-[#d97706] transition-[width] ease-linear"
            style={{
              width: on ? "88%" : "6%",
              transitionDuration: on ? "2000ms" : "0ms",
            }}
          />
        </div>
      </div>
    </Scene>
  );
}

/** One recording, exported again and again by hand: a tall cut, a square cut, captions, a thumbnail. */
function ByHand({ on }: { on: boolean }) {
  const EXPORTS = [
    "Tall cut, 9:16",
    "Square cut, 1:1",
    "Captions burned in",
    "Thumbnail",
  ];
  return (
    <Scene label="One recording exported by hand four times: a tall cut, a square cut, captions and a thumbnail">
      <Step on={on} i={0} className="flex items-center gap-3">
        <Image
          src="/media/split/youtube.jpg"
          alt=""
          width={96}
          height={54}
          className="h-[36px] w-[64px] rounded-md object-cover"
          aria-hidden="true"
        />
        <span className="text-[13px] font-semibold text-[var(--ink)]">
          Interview.mp4
        </span>
      </Step>
      <ul className="mt-4 flex flex-col gap-2.5">
        {EXPORTS.map((e, i) => (
          <Step
            key={e}
            on={on}
            i={i + 1}
            as="li"
            className="flex items-center gap-2.5 text-[12.5px] text-[var(--soft)]"
          >
            <Download
              className="size-3.5 shrink-0 text-[var(--mute)]"
              aria-hidden="true"
            />
            <span className="w-[120px] shrink-0">{e}</span>
            <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--panel)]">
              <span
                className="block h-full rounded-full bg-[var(--ink)] transition-[width] ease-linear"
                style={{
                  width: on ? "100%" : "0%",
                  transitionDuration: on ? "900ms" : "0ms",
                  transitionDelay: on ? `${(i + 1) * 450 + 300}ms` : "0ms",
                }}
              />
            </span>
          </Step>
        ))}
      </ul>
      <Step on={on} i={6}>
        <p className="mt-4 text-[12.5px] text-[var(--soft)]">
          And again for the next recording.
        </p>
      </Step>
    </Scene>
  );
}

/** The same clip saved in four places, and nobody sure which one was approved. */
function Scattered({ on }: { on: boolean }) {
  const FILES = [
    ["clip_final.mp4", "Downloads"],
    ["clip_final_v2.mp4", "Team chat"],
    ["clip_FINAL_approved.mp4", "Desktop"],
    ["clip_final_v3.mp4", "Email"],
    ["clip_final_v3 (1).mp4", "Downloads"],
  ];
  return (
    <Scene label="The same clip saved in downloads, a chat, the desktop and an email, and nobody knows which one was approved">
      <ul className="flex flex-col gap-2">
        {FILES.map(([name, where], i) => (
          <Step
            key={name}
            on={on}
            i={i}
            as="li"
            className="flex items-center gap-2.5 text-[12.5px]"
          >
            <FileVideo
              className="size-4 shrink-0 text-[var(--mute)]"
              aria-hidden="true"
            />
            <span className="flex-1 truncate font-mono text-[11.5px] text-[var(--ink)]">
              {name}
            </span>
            <span className="text-[var(--mute)]">{where}</span>
          </Step>
        ))}
      </ul>
      <Step on={on} i={5} className="mt-4 ml-auto w-fit max-w-[85%]">
        <p className="rounded-2xl rounded-tr-sm bg-[var(--ink)] px-3 py-2 text-[13px] leading-snug text-white">
          Which one did we approve?
        </p>
      </Step>
    </Scene>
  );
}

const GAPS = [
  {
    title: "Two apps, one job",
    body: "You plan the edit in your AI app, then do it again by hand in the editor.",
    Scene: TwoApps,
  },
  {
    title: "The AI can't see your work",
    body: "It doesn't know your uploads, your automations or how the last run went, so you paste them in.",
    Scene: CantSee,
  },
  {
    title: "Tokens on every cut",
    body: "Editing with an AI assistant spends tokens on every cut, on every video.",
    Scene: Tokens,
  },
];

/**
 * What an AI app can't do on its own, each shown as the small scene it describes: the cuts made twice,
 * the transcript pasted in, the tokens spent on every video. Plays once on screen; still with reduced motion.
 */
export function AiGaps({ gaps = GAPS }: { gaps?: typeof GAPS } = {}) {
  const box = useRef<HTMLUListElement>(null);
  const seen = useInView(box, { once: true, amount: 0.35 });
  const still = useReducedMotion();
  const on = Boolean(still) || seen;
  return (
    <ul ref={box} className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-3">
      {gaps.map(({ title, body, Scene: S }) => (
        <li key={title}>
          <S on={on} />
          <h3 className="mt-6 font-display text-[1.15rem] text-[var(--ink)]">
            {title}
          </h3>
          <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--soft)]">
            {body}
          </p>
        </li>
      ))}
    </ul>
  );
}

const HOW_GAPS = [
  {
    title: "Every clip cut by hand",
    body: "One recording becomes many exports: a tall cut, a square cut, captions, a thumbnail. The same steps, every time.",
    Scene: ByHand,
  },
  {
    title: "AI billed on every video",
    body: "Clipping apps run AI on every video and bill you for it, and editing with an AI assistant spends tokens on every cut.",
    Scene: ({ on }: { on: boolean }) => (
      <Tokens
        on={on}
        label="Every video is run through AI again, and billed again"
        spent="AI billed"
      />
    ),
  },
  {
    title: "Files everywhere",
    body: "Clips sit in downloads folders and chat threads, and nobody knows which version was approved.",
    Scene: Scattered,
  },
];

/** The old way on How It Works, shown as the same kind of small scenes as on AI Apps. */
export function HowGaps() {
  return <AiGaps gaps={HOW_GAPS} />;
}
