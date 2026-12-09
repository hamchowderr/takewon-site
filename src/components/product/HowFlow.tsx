"use client";

import { Upload } from "lucide-react";
import { useRef, type ReactNode, type RefObject } from "react";
import { useReducedMotion } from "motion/react";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { BrandMark } from "@/components/brand/BrandMark";
import { DropboxMark, GoogleMeetMark, TeamsMark, ZoomMark } from "@/components/brand/AppLogos";
import { BrandIcon, FileLogo, icons } from "@/components/brand/Logo";

type Node = { name: string; mark: ReactNode };

const IN: Node[] = [
  { name: "Upload", mark: <Upload className="size-5 text-[var(--accent)]" aria-hidden="true" /> },
  { name: "Zoom", mark: <ZoomMark /> },
  { name: "Google Meet", mark: <GoogleMeetMark /> },
  { name: "Microsoft Teams", mark: <TeamsMark /> },
  { name: "Dropbox", mark: <DropboxMark /> },
];

const OUT: Node[] = [
  { name: "TikTok", mark: <BrandIcon icon={icons.tiktok} /> },
  { name: "Instagram", mark: <BrandIcon icon={icons.instagram} /> },
  { name: "YouTube", mark: <BrandIcon icon={icons.youtube} /> },
  { name: "LinkedIn", mark: <FileLogo name="linkedin" size={20} /> },
  { name: "Facebook", mark: <BrandIcon icon={icons.facebook} /> },
];

function Dot({ node, ref }: { node: Node; ref: RefObject<HTMLSpanElement | null> }) {
  return (
    <span className="flex flex-col items-center gap-1.5">
      <span ref={ref} role="img" aria-label={node.name} title={node.name} className="relative z-10 flex size-11 items-center justify-center rounded-full bg-white shadow-[0_0_0_1px_rgba(0,0,0,.05),0_4px_12px_rgba(0,0,0,.06)] sm:size-12 [&_img]:size-5 [&_svg]:size-5">
        {node.mark}
      </span>
      <span className="hidden text-[12px] text-[var(--soft)] sm:block" aria-hidden="true">
        {node.name}
      </span>
    </span>
  );
}

/**
 * One recording in, a clip for every feed out: where recordings come from, takewon in the middle,
 * and the feeds the clips are made for, joined by Magic UI Animated Beams.
 */
export function HowFlow() {
  const box = useRef<HTMLDivElement>(null);
  const hub = useRef<HTMLSpanElement>(null);
  const i0 = useRef<HTMLSpanElement>(null);
  const i1 = useRef<HTMLSpanElement>(null);
  const i2 = useRef<HTMLSpanElement>(null);
  const i3 = useRef<HTMLSpanElement>(null);
  const i4 = useRef<HTMLSpanElement>(null);
  const o0 = useRef<HTMLSpanElement>(null);
  const o1 = useRef<HTMLSpanElement>(null);
  const o2 = useRef<HTMLSpanElement>(null);
  const o3 = useRef<HTMLSpanElement>(null);
  const o4 = useRef<HTMLSpanElement>(null);
  const still = useReducedMotion();
  const beam = { containerRef: box, pathColor: "#0b0b12", pathOpacity: 0.12, gradientStartColor: "#5b3df5", gradientStopColor: "#b8afff", duration: still ? 1e6 : 4 };

  return (
    <div ref={box} className="relative mx-auto flex w-full max-w-[860px] items-center justify-between gap-4 py-4" role="group" aria-label="Recordings come in from an upload, Zoom, Google Meet, Microsoft Teams or Dropbox, and go out as clips for TikTok, Instagram, YouTube, LinkedIn and Facebook">
      <div className="flex flex-col gap-4 sm:gap-5">
        <Dot node={IN[0]} ref={i0} />
        <Dot node={IN[1]} ref={i1} />
        <Dot node={IN[2]} ref={i2} />
        <Dot node={IN[3]} ref={i3} />
        <Dot node={IN[4]} ref={i4} />
      </div>
      <span className="flex flex-col items-center gap-2">
        <span ref={hub} className="relative z-10 flex size-20 items-center justify-center rounded-3xl bg-white shadow-[0_0_0_1px_rgba(0,0,0,.05),0_12px_32px_rgba(109,92,255,.18)] sm:size-24">
          <BrandMark size={44} />
        </span>
        <span className="font-display text-[15px] text-[var(--ink)]">takewon</span>
      </span>
      <div className="flex flex-col gap-4 sm:gap-5">
        <Dot node={OUT[0]} ref={o0} />
        <Dot node={OUT[1]} ref={o1} />
        <Dot node={OUT[2]} ref={o2} />
        <Dot node={OUT[3]} ref={o3} />
        <Dot node={OUT[4]} ref={o4} />
      </div>
      <AnimatedBeam {...beam} fromRef={i0} toRef={hub} curvature={36} />
      <AnimatedBeam {...beam} fromRef={i1} toRef={hub} curvature={18} delay={0.3} />
      <AnimatedBeam {...beam} fromRef={i2} toRef={hub} delay={0.6} />
      <AnimatedBeam {...beam} fromRef={i3} toRef={hub} curvature={-18} delay={0.9} />
      <AnimatedBeam {...beam} fromRef={i4} toRef={hub} curvature={-36} delay={1.2} />
      <AnimatedBeam {...beam} fromRef={hub} toRef={o0} curvature={36} delay={1.5} />
      <AnimatedBeam {...beam} fromRef={hub} toRef={o1} curvature={18} delay={1.8} />
      <AnimatedBeam {...beam} fromRef={hub} toRef={o2} delay={2.1} />
      <AnimatedBeam {...beam} fromRef={hub} toRef={o3} curvature={-18} delay={2.4} />
      <AnimatedBeam {...beam} fromRef={hub} toRef={o4} curvature={-36} delay={2.7} />
    </div>
  );
}
