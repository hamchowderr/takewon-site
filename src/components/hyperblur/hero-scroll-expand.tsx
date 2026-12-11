"use client";

// Hyperblur: Hero Scroll Expand (MIT), https://hyperblur.dev/effects/hero-scroll-expand
// Changed for takewon.com: the drawn sunset is replaced by a media slot (a real video), the
// colours come from the site tokens, and the top bar, actions and closing caption are slots.

import * as React from "react";

export interface HeroScrollExpandProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** The full heading, for screen readers and search. The two halves below are what shows. */
  title: string;
  titleStart: string;
  titleEnd: string;
  subtitle?: React.ReactNode;
  /** Buttons under the subtitle, before the media opens. */
  actions?: React.ReactNode;
  /** The picture that grows from a card to the whole screen. */
  media: React.ReactNode;
  /** Left of the top bar, such as a breadcrumb. */
  topStart?: React.ReactNode;
  /** Right of the top bar, such as where the footage is from. */
  topEnd?: React.ReactNode;
  /** A small line above the caption once the media is open, such as a timecode. */
  stamp?: string;
  /** The words over the open media. */
  caption?: React.ReactNode;
  /** The button beside the caption once the media is open. */
  action?: React.ReactNode;
  /** The footage's width over its height, so the open frame shows all of it. */
  aspect?: number;
  /** How many screens of scrolling the opening takes. */
  length?: number;
  height?: string;
  /** The id on the heading, for aria-labelledby. */
  headingId?: string;
  /** Fixed progress from 0 to 1, for tests and screenshots. */
  progress?: number;
  /** Called as the media opens, from 0 to 1. */
  onOpen?: (open: number) => void;
}

const css = `
.hb-va1 {
  --hb-va1-e: 0;
  --hb-va1-o: 0;
  position: relative;
  width: 100%;
  height: var(--hb-va1-h);
  color: #f3f3f6;
  background: var(--ink);
}
.hb-va1[data-pinned="true"] { height: calc(var(--hb-va1-h) * var(--hb-va1-len)); }
.hb-va1 *, .hb-va1 *::before, .hb-va1 *::after { box-sizing: border-box; }
.hb-va1-stage {
  position: sticky;
  top: var(--hb-va1-top, 0px);
  height: var(--hb-va1-h);
  overflow: hidden;
  container-type: size;
  isolation: isolate;
}
.hb-va1-top {
  position: absolute;
  inset: 0 0 auto;
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: max(20px, 3.4cqh) max(16px, 4cqw);
  font-size: 14px;
  color: rgb(243 243 246 / 0.62);
}
.hb-va1-top a { color: rgb(243 243 246 / 0.78); text-decoration: none; }
.hb-va1-top a:hover { color: #fff; }
.hb-va1-top a:focus-visible { outline: 2px solid #fff; outline-offset: 3px; border-radius: 4px; }
.hb-va1-media {
  position: absolute;
  inset: 0;
  /* The open frame keeps the footage's own shape, so the whole picture shows, corner logos too */
  width: min(100cqw, 100cqh * var(--hb-va1-ar));
  height: min(100cqh, 100cqw / var(--hb-va1-ar));
  margin: auto;
  z-index: 1;
  background: #000;
  --hb-va1-s: calc(0.36 + var(--hb-va1-e) * 0.64);
  transform: scale(var(--hb-va1-s));
  clip-path: inset(0 round calc(22px * (1 - var(--hb-va1-e)) / var(--hb-va1-s)));
  box-shadow: 0 60px 120px -40px rgb(0 0 0 / 0.8);
  will-change: transform;
}
.hb-va1-scene {
  position: absolute;
  inset: 0;
}
.hb-va1-scene > * { width: 100%; height: 100%; object-fit: cover; display: block; }
.hb-va1-shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 55%, rgb(0 0 0 / calc(0.25 + var(--hb-va1-o) * 0.45)));
}
.hb-va1-head {
  position: absolute;
  inset: 0;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 42cqw;
  margin: 0;
  pointer-events: none;
  font-family: var(--display);
  font-size: clamp(2.2rem, 4.6cqw, 5.5rem);
  font-weight: 600;
  line-height: 0.92;
  letter-spacing: -0.045em;
  white-space: nowrap;
}
.hb-va1-w {
  display: block;
  opacity: calc(1 - var(--hb-va1-e) * 1.6);
  filter: blur(calc(var(--hb-va1-e) * 10px));
}
.hb-va1-w:first-child { text-align: right; width: 26cqw; transform: translateX(calc(var(--hb-va1-e) * -30cqw)); }
.hb-va1-w:last-child { width: 26cqw; transform: translateX(calc(var(--hb-va1-e) * 30cqw)); color: #b9adff; }
.hb-va1-sub {
  position: absolute;
  left: 50%;
  bottom: max(28px, 7cqh);
  z-index: 3;
  width: min(36rem, 88cqw);
  margin: 0;
  transform: translate(-50%, calc(var(--hb-va1-e) * 30px));
  opacity: calc(1 - var(--hb-va1-e) * 2.2);
  text-align: center;
}
.hb-va1[data-open="true"] .hb-va1-sub { pointer-events: none; }
.hb-va1-lede {
  margin: 0;
  font-size: clamp(15px, 1.5cqw, 18px);
  line-height: 1.55;
  color: rgb(243 243 246 / 0.7);
  text-wrap: pretty;
}
.hb-va1-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-top: 22px; }
.hb-va1 .hb-va1-light { background: #fff; color: var(--ink); }
.hb-va1 .hb-va1-light:hover { background: #e9e6ff; }
.hb-va1 .hb-va1-alt { background: rgb(255 255 255 / 0.08); color: #fff; box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.16); }
.hb-va1 .hb-va1-alt:hover { background: rgb(255 255 255 / 0.14); }
.hb-va1 .btn:focus-visible { outline: 2px solid #b9adff; outline-offset: 3px; }
.hb-va1-over {
  position: absolute;
  inset: auto 0 0;
  z-index: 3;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding: 0 max(16px, 4cqw) max(36px, 7cqh);
  opacity: var(--hb-va1-o);
  transform: translateY(calc((1 - var(--hb-va1-o)) * 24px));
  pointer-events: none;
}
.hb-va1[data-over="true"] .hb-va1-over { pointer-events: auto; }
.hb-va1-cap {
  max-width: 24ch;
  margin: 0;
  font-family: var(--display);
  font-size: clamp(1.35rem, 3.2cqw, 2.75rem);
  font-weight: 500;
  line-height: 1.06;
  letter-spacing: -0.03em;
  text-wrap: balance;
  text-shadow: 0 2px 30px rgb(0 0 0 / 0.45);
}
.hb-va1-tc {
  display: block;
  margin-bottom: 12px;
  font-family: var(--mono);
  font-size: 12px;
  letter-spacing: 0.08em;
  color: rgb(243 243 246 / 0.7);
  text-shadow: none;
}
.hb-va1-bar {
  position: absolute;
  left: max(16px, 4cqw);
  right: max(16px, 4cqw);
  bottom: max(16px, 3cqh);
  z-index: 3;
  height: 2px;
  border-radius: 2px;
  background: rgb(255 255 255 / 0.16);
  opacity: var(--hb-va1-o);
  overflow: hidden;
}
.hb-va1-bar::after {
  content: "";
  position: absolute;
  inset: 0;
  transform-origin: 0 50%;
  transform: scaleX(var(--hb-va1-o));
  background: #b9adff;
}
@container (max-width: 640px) {
  .hb-va1-head { flex-direction: column; justify-content: flex-start; gap: 0; padding-top: 12cqh; font-size: clamp(2.4rem, 12cqw, 4rem); }
  .hb-va1-w:first-child, .hb-va1-w:last-child { width: auto; text-align: center; }
  .hb-va1-w:last-child { margin-top: 33cqh; }
  .hb-va1-w:first-child { transform: translateY(calc(var(--hb-va1-e) * -30cqh)); }
  .hb-va1-w:last-child { transform: translateY(calc(var(--hb-va1-e) * 30cqh)); }
  .hb-va1-media { --hb-va1-s: calc(0.86 + var(--hb-va1-e) * 0.14); transform: translateY(calc((1 - var(--hb-va1-e)) * -14cqh)) scale(var(--hb-va1-s)); box-shadow: none; }
  .hb-va1-sub { top: 66cqh; bottom: auto; }
  .hb-va1-actions { margin-top: 16px; }
  .hb-va1-lede { font-size: 15px; }
  .hb-va1-over { flex-direction: column; align-items: flex-start; }
}
`;

function ease(x: number) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function clamp01(x: number) {
  return Math.min(1, Math.max(0, x));
}

/** Calls `apply` with how far the section has been scrolled through, 0 to 1. Reduced motion: 1. */
function useScrollProgress(ref: React.RefObject<HTMLElement | null>, apply: (p: number) => void, progress: number | undefined) {
  const applyRef = React.useRef(apply);
  React.useLayoutEffect(() => {
    applyRef.current = apply;
  });
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const run = (p: number) => applyRef.current(clamp01(p));
    if (typeof progress === "number") {
      run(progress);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      run(1);
      return;
    }
    let raf = 0;
    const measure = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const stage = el.querySelector<HTMLElement>(".hb-va1-stage");
      const top = stage ? parseFloat(getComputedStyle(stage).top) || 0 : 0;
      const span = r.height - (stage?.offsetHeight ?? window.innerHeight);
      run(span > 1 ? (top - r.top) / span : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref, progress]);
}

export function HeroScrollExpand({
  title,
  titleStart,
  titleEnd,
  subtitle,
  actions,
  media,
  topStart,
  topEnd,
  stamp,
  caption,
  action,
  aspect = 16 / 9,
  length = 2.2,
  height = "100svh",
  progress,
  onOpen,
  headingId,
  className,
  style,
  ...rest
}: HeroScrollExpandProps) {
  const ref = React.useRef<HTMLElement>(null);
  const pinned = progress === undefined;

  useScrollProgress(
    ref,
    (p) => {
      const el = ref.current;
      if (!el) return;
      const e = ease(clamp01(p / 0.7));
      const o = clamp01((p - 0.66) / 0.24);
      el.style.setProperty("--hb-va1-e", e.toFixed(4));
      el.style.setProperty("--hb-va1-o", o.toFixed(4));
      el.dataset.open = e > 0.4 ? "true" : "false";
      el.dataset.over = o > 0.5 ? "true" : "false";
      onOpen?.(e);
    },
    progress,
  );

  return (
    <section
      ref={ref}
      className={["hb-va1", className].filter(Boolean).join(" ")}
      data-pinned={pinned ? "true" : "false"}
      style={{ "--hb-va1-h": height, "--hb-va1-len": length, "--hb-va1-ar": aspect, ...style } as React.CSSProperties}
      {...rest}
    >
      <style href="hb-hero-scroll-expand" precedence="default">
        {css}
      </style>
      <div className="hb-va1-stage">
        <div className="hb-va1-top">
          <div>{topStart}</div>
          <div>{topEnd}</div>
        </div>
        <div className="hb-va1-media">
          <div className="hb-va1-scene">{media}</div>
          <div className="hb-va1-shade" aria-hidden="true" />
        </div>
        <h1 id={headingId} className="hb-va1-head">
          <span className="sr-only">{title}</span>
          <span className="hb-va1-w" aria-hidden="true">
            {titleStart}
          </span>
          <span className="hb-va1-w" aria-hidden="true">
            {titleEnd}
          </span>
        </h1>
        {subtitle || actions ? (
          <div className="hb-va1-sub">
            {subtitle ? <p className="hb-va1-lede">{subtitle}</p> : null}
            {actions ? <div className="hb-va1-actions">{actions}</div> : null}
          </div>
        ) : null}
        <div className="hb-va1-over">
          {caption ? (
            <p className="hb-va1-cap">
              {stamp ? <span className="hb-va1-tc">{stamp}</span> : null}
              {caption}
            </p>
          ) : null}
          {action}
        </div>
        <div className="hb-va1-bar" aria-hidden="true" />
      </div>
    </section>
  );
}
