"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useSpring, useTransform, type Variants } from "motion/react";
import {
  Bug,
  CircleCheckBig,
  CircleDashed,
  Clapperboard,
  Compass,
  Gift,
  KeyRound,
  MessageCircle,
  PhoneCall,
  Play,
  Repeat,
  Scissors,
  type LucideIcon,
} from "lucide-react";
import { MovingIcon } from "@/components/MovingIcon";
import FacebookIcon from "@/components/itshover/facebook-icon";
import InstagramIcon from "@/components/itshover/instagram-icon";
import LinkedinIcon from "@/components/itshover/linkedin-icon";
import TiktokIcon from "@/components/itshover/tiktok-icon";
import TwitterXIcon from "@/components/itshover/twitter-x-icon";
import YoutubeIcon from "@/components/itshover/youtube-icon";
import { useReducedMotion } from "@/lib/useReducedMotion";

const ease = [0.16, 1, 0.3, 1] as const;

/* ---------- scroll-linked: reading progress along the top ---------- */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.3 });
  return <motion.div className="beta-progress" style={{ scaleX }} aria-hidden="true" />;
}

/* ---------- parallax: the hero recording rises and grows as you scroll ---------- */

export function HeroParallax({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.45], [0.88, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 0.45], [14, 0]);
  const y = useTransform(scrollYProgress, [0.45, 1], [0, -60]);
  return (
    <div className="beta-hero-stage" ref={ref} style={{ perspective: 1400 }}>
      <motion.div style={reduce ? undefined : { scale, rotateX, y, transformOrigin: "50% 0%" }}>{children}</motion.div>
    </div>
  );
}

/** Background shapes behind the hero that drift at different speeds (parallax layers). */
export function HeroGlow() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const a = useTransform(scrollY, [0, 900], [0, 180]);
  const b = useTransform(scrollY, [0, 900], [0, -120]);
  return (
    <div className="beta-glow" aria-hidden="true">
      <motion.span className="g1" style={reduce ? undefined : { y: a }} />
      <motion.span className="g2" style={reduce ? undefined : { y: b }} />
    </div>
  );
}

/* ---------- scroll-triggered: lists that come in one item after another ---------- */

const list: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

export function Stagger({ children, className, label, as = "ul" }: { children: ReactNode; className?: string; label?: string; as?: "ul" | "ol" }) {
  const reduce = useReducedMotion();
  const Tag = as === "ol" ? motion.ol : motion.ul;
  return (
    <Tag className={className} aria-label={label} variants={list} initial={reduce ? false : "hidden"} whileInView="show" viewport={{ once: true, amount: 0.15 }}>
      {children}
    </Tag>
  );
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.li className={className} variants={item}>
      {children}
    </motion.li>
  );
}

/** An icon in a soft tile that pops in, then wobbles when its row is hovered. */
function IconTile({ icon: Icon, size = 22 }: { icon: LucideIcon; size?: number }) {
  return (
    <motion.span
      className="beta-icon"
      aria-hidden="true"
      variants={{ hidden: { scale: 0.4, rotate: -20, opacity: 0 }, show: { scale: 1, rotate: 0, opacity: 1, transition: { type: "spring", stiffness: 380, damping: 16 } } }}
    >
      <Icon size={size} strokeWidth={2} />
    </motion.span>
  );
}

const GET_ICONS = [Play, Gift, MessageCircle, Compass];
const ASK_ICONS = [Clapperboard, Bug, PhoneCall];
const AIM_ICONS = [Repeat, Scissors, KeyRound];

export function Points({ list: rows, kind, label }: { list: { title: string; body: string }[]; kind: "gets" | "asks"; label: string }) {
  const icons = kind === "gets" ? GET_ICONS : ASK_ICONS;
  return (
    <Stagger className="beta-points" label={label}>
      {rows.map((g, i) => (
        <StaggerItem key={g.title}>
          <IconTile icon={icons[i]!} />
          <div>
            <h4>{g.title}</h4>
            <p>{g.body}</p>
          </div>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export function Aims({ aims }: { aims: { title: string; body: string }[] }) {
  return (
    <Stagger className="beta-aims" label="What the goal means">
      {aims.map((a, i) => (
        <StaggerItem key={a.title}>
          <IconTile icon={AIM_ICONS[i]!} size={24} />
          <h3>{a.title}</h3>
          <p>{a.body}</p>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

/* ---------- roadmap: bars fill as you scroll to them, ticks pop in ---------- */

/** A roadmap bar that fills to `to` as it scrolls up into view. */
function StageBar({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 92%", "start 55%"] });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, to]);
  return (
    <span className="beta-stage-bar" aria-hidden="true" ref={ref}>
      <motion.span className="beta-stage-fill" style={{ scaleX: reduce ? to : scaleX }} />
    </span>
  );
}

export function RoadStages({ stages }: { stages: { stage: string; note: string; items: string[] }[] }) {
  const fills = [1, 0.35, 0];
  return (
    <ol className="beta-stages">
      {stages.map((r, i) => (
        <li key={r.stage} className={`beta-stage stage-${i}`}>
          <StageBar to={fills[i] ?? 0} />
          <h4>{r.stage}</h4>
          <p className="beta-stage-note">{r.note}</p>
          <Stagger>
            {r.items.map((it) => (
              <StaggerItem key={it}>
                <motion.span
                  className="beta-tick"
                  aria-hidden="true"
                  variants={{ hidden: { scale: 0 }, show: { scale: 1, transition: { type: "spring", stiffness: 500, damping: 18 } } }}
                >
                  {i === 0 ? <CircleCheckBig size={18} strokeWidth={2.2} /> : <CircleDashed size={18} strokeWidth={2} />}
                </motion.span>
                <span>{it}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </li>
      ))}
    </ol>
  );
}

/* ---------- the platforms takewon makes clips for: floating logos and a moving strip ---------- */

export const BETA_PLATFORMS = [
  { name: "TikTok", label: "TikTok", icon: TiktokIcon, color: "#111111" },
  { name: "YouTube", label: "YouTube Shorts", icon: YoutubeIcon, color: "#FF0033" },
  { name: "Instagram", label: "Instagram Reels", icon: InstagramIcon, color: "#E1306C" },
  { name: "LinkedIn", label: "LinkedIn", icon: LinkedinIcon, color: "#0A66C2" },
  { name: "X", label: "X", icon: TwitterXIcon, color: "#111111" },
  { name: "Facebook", label: "Facebook", icon: FacebookIcon, color: "#1877F2" },
] as const;

const FLOAT = [
  { p: 0, side: "left", x: 4, y: 40, size: 64, speed: 140, tilt: -12 },
  { p: 2, side: "left", x: 9, y: 250, size: 76, speed: 220, tilt: 10 },
  { p: 4, side: "left", x: 2, y: 450, size: 52, speed: 90, tilt: -6 },
  { p: 1, side: "right", x: 5, y: 60, size: 76, speed: 200, tilt: 12 },
  { p: 3, side: "right", x: 2, y: 280, size: 60, speed: 120, tilt: -10 },
  { p: 5, side: "right", x: 8, y: 470, size: 56, speed: 170, tilt: 8 },
] as const;

function FloatLogo({ f }: { f: (typeof FLOAT)[number] }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, -f.speed]);
  const P = BETA_PLATFORMS[f.p];
  return (
    <motion.span
      className="beta-float"
      data-platform={P.name}
      style={{ [f.side]: `${f.x}%`, top: f.y, color: P.color, rotate: f.tilt, y: reduce ? 0 : y }}
      initial={reduce ? false : { opacity: 0, scale: 0.4 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.3 + f.p * 0.08 }}
    >
      <span className="beta-float-bob" style={{ animationDelay: `${-f.p * 0.7}s` }}>
        <MovingIcon icon={P.icon} size={f.size} strokeWidth={1.7} trigger=".beta-float" />
      </span>
    </motion.span>
  );
}

/** Platform logos floating in the hero's side margins, moving at different speeds as you scroll. Wide screens only. */
export function FloatingLogos() {
  return (
    <div className="beta-floats" aria-hidden="true">
      {FLOAT.map((f) => (
        <FloatLogo key={`${f.side}-${f.p}`} f={f} />
      ))}
    </div>
  );
}

/** A strip of the platforms that slides by on its own; hover a logo to play it. Stands still with reduced motion. */
export function PlatformStrip() {
  const row = [...BETA_PLATFORMS, ...BETA_PLATFORMS];
  return (
    <div className="beta-strip" aria-label="Clips made for TikTok, YouTube Shorts, Instagram Reels, LinkedIn, X and Facebook" role="img">
      <p className="beta-strip-label" aria-hidden="true">
        Clips made for
      </p>
      <div className="beta-strip-track" aria-hidden="true">
        {row.map((P, i) => (
          <span className="beta-chip" key={`${P.name}-${i}`} style={{ color: P.color }}>
            <MovingIcon icon={P.icon} size={26} strokeWidth={1.9} trigger=".beta-chip" />
            <span className="beta-chip-name">{P.label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
