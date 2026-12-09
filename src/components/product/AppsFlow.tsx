"use client";

import { CheckCircle2, LayoutList, Play, Upload, Workflow } from "lucide-react";
import { useRef, type ReactNode, type RefObject } from "react";
import { siClaude, siCursor } from "simple-icons";
import { useReducedMotion } from "motion/react";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { BrandMark } from "@/components/brand/BrandMark";
import { ChatGptMark } from "@/components/brand/AppLogos";
import { BrandIcon, FileLogo } from "@/components/brand/Logo";

type Node = { name: string; mark: ReactNode };

const tool = "size-5 text-[var(--accent)]";

/** The AI apps with their own setup steps in the docs. */
const APPS: Node[] = [
  { name: "Claude", mark: <BrandIcon icon={siClaude} /> },
  { name: "ChatGPT", mark: <ChatGptMark /> },
  { name: "Cursor", mark: <BrandIcon icon={siCursor} /> },
  { name: "Claude Code", mark: <BrandIcon icon={siClaude} /> },
  { name: "n8n", mark: <FileLogo name="n8n" size={20} /> },
];

/** What the app can reach in takewon, the groups of tools it offers. */
const REACH: Node[] = [
  { name: "Uploads", mark: <Upload className={tool} aria-hidden="true" /> },
  { name: "Automations", mark: <Workflow className={tool} aria-hidden="true" /> },
  { name: "Runs", mark: <Play className={tool} aria-hidden="true" /> },
  { name: "Review", mark: <CheckCircle2 className={tool} aria-hidden="true" /> },
  { name: "Storyboards", mark: <LayoutList className={tool} aria-hidden="true" /> },
];

function Dot({ node, ref }: { node: Node; ref: RefObject<HTMLSpanElement | null> }) {
  return (
    <span className="flex flex-col items-center gap-1.5">
      <span ref={ref} role="img" aria-label={node.name} title={node.name} className="relative z-10 flex size-11 items-center justify-center rounded-full bg-white shadow-[0_0_0_1px_rgba(0,0,0,.05),0_4px_12px_rgba(0,0,0,.06)] sm:size-12 [&_img]:size-5 [&_svg]:size-5">
        {node.mark}
      </span>
      <span className="hidden text-sm text-[var(--soft)] sm:block" aria-hidden="true">
        {node.name}
      </span>
    </span>
  );
}

/**
 * Your AI apps on one side, what they can reach in takewon on the other, joined through takewon by
 * Magic UI Animated Beams.
 */
export function AppsFlow() {
  const box = useRef<HTMLDivElement>(null);
  const hub = useRef<HTMLSpanElement>(null);
  const a0 = useRef<HTMLSpanElement>(null);
  const a1 = useRef<HTMLSpanElement>(null);
  const a2 = useRef<HTMLSpanElement>(null);
  const a3 = useRef<HTMLSpanElement>(null);
  const a4 = useRef<HTMLSpanElement>(null);
  const r0 = useRef<HTMLSpanElement>(null);
  const r1 = useRef<HTMLSpanElement>(null);
  const r2 = useRef<HTMLSpanElement>(null);
  const r3 = useRef<HTMLSpanElement>(null);
  const r4 = useRef<HTMLSpanElement>(null);
  const still = useReducedMotion();
  const beam = { containerRef: box, pathColor: "#0b0b12", pathOpacity: 0.12, gradientStartColor: "#5b3df5", gradientStopColor: "#b8afff", duration: still ? 1e6 : 4 };

  return (
    <div ref={box} className="relative mx-auto flex w-full max-w-[860px] items-center justify-between gap-4 py-4" role="group" aria-label="Claude, ChatGPT, Cursor, Claude Code and n8n connect to takewon, and reach your uploads, automations, runs, review and storyboards">
      <div className="flex flex-col gap-4 sm:gap-5">
        <Dot node={APPS[0]} ref={a0} />
        <Dot node={APPS[1]} ref={a1} />
        <Dot node={APPS[2]} ref={a2} />
        <Dot node={APPS[3]} ref={a3} />
        <Dot node={APPS[4]} ref={a4} />
      </div>
      <span className="flex flex-col items-center gap-2">
        <span ref={hub} className="relative z-10 flex size-20 items-center justify-center rounded-3xl bg-white shadow-[0_0_0_1px_rgba(0,0,0,.05),0_12px_32px_rgba(109,92,255,.18)] sm:size-24">
          <BrandMark size={44} />
        </span>
        <span className="font-display text-[15px] text-[var(--ink)]">takewon</span>
      </span>
      <div className="flex flex-col gap-4 sm:gap-5">
        <Dot node={REACH[0]} ref={r0} />
        <Dot node={REACH[1]} ref={r1} />
        <Dot node={REACH[2]} ref={r2} />
        <Dot node={REACH[3]} ref={r3} />
        <Dot node={REACH[4]} ref={r4} />
      </div>
      <AnimatedBeam {...beam} fromRef={a0} toRef={hub} curvature={36} />
      <AnimatedBeam {...beam} fromRef={a1} toRef={hub} curvature={18} delay={0.3} />
      <AnimatedBeam {...beam} fromRef={a2} toRef={hub} delay={0.6} />
      <AnimatedBeam {...beam} fromRef={a3} toRef={hub} curvature={-18} delay={0.9} />
      <AnimatedBeam {...beam} fromRef={a4} toRef={hub} curvature={-36} delay={1.2} />
      <AnimatedBeam {...beam} fromRef={hub} toRef={r0} curvature={36} delay={1.5} />
      <AnimatedBeam {...beam} fromRef={hub} toRef={r1} curvature={18} delay={1.8} />
      <AnimatedBeam {...beam} fromRef={hub} toRef={r2} delay={2.1} />
      <AnimatedBeam {...beam} fromRef={hub} toRef={r3} curvature={-18} delay={2.4} />
      <AnimatedBeam {...beam} fromRef={hub} toRef={r4} curvature={-36} delay={2.7} />
    </div>
  );
}
