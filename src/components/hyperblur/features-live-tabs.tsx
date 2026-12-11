"use client";

// Hyperblur: Features Live Tabs (MIT), https://hyperblur.dev/effects/features-live-tabs
// Changed for takewon.com: each tab's drawn scene is a slot for a real file (its still on the tab,
// the file itself in the big panel), the stat line is a "made by" line, colours come from the
// site tokens, the tour only runs while the section is on screen and stops once someone picks a
// tab, on a phone the tabs scroll in their own row, and the dark card can hold more under its text.

import * as React from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

export interface FeaturesLiveTabsItem {
  /** The short name on the tab. */
  label: string;
  title: string;
  body: string;
  /** The small picture on the tab. */
  mini: React.ReactNode;
  /** What the big panel shows for this tab. */
  view: React.ReactNode;
  /** More under the text in the dark card, such as the files it makes. */
  detail?: React.ReactNode;
  /** The line at the foot of the dark card, such as what made it. */
  foot?: React.ReactNode;
}

export interface FeaturesLiveTabsProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "onChange" | "defaultValue"> {
  title: string;
  subtitle?: string;
  items: FeaturesLiveTabsItem[];
  defaultValue?: number;
  onChange?: (index: number) => void;
  autoPlay?: boolean;
  interval?: number;
  /** The id of the heading, for aria-labelledby. */
  headingId?: string;
}

const css = `
@keyframes hb-wa2-zoom { from { opacity: 0; transform: translate3d(0, 4%, 0) scale(.6); } to { opacity: 1; transform: none; } }
@keyframes hb-wa2-fill { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes hb-wa2-fade { from { opacity: 0; transform: translate3d(0, 8px, 0); } to { opacity: 1; transform: none; } }
.hb-wa2 { position: relative; width: 100%; container-type: inline-size; color: var(--ink); }
.hb-wa2 *, .hb-wa2 *::before, .hb-wa2 *::after { box-sizing: border-box; }
.hb-wa2-head { max-width: 720px; margin: 0 auto clamp(28px, 4cqi, 48px); text-align: center; }
.hb-wa2-title { margin: 0; font-family: var(--display); font-size: clamp(2rem, 4.4cqi, 3.25rem); font-weight: 600; line-height: 1.04; letter-spacing: -.035em; text-wrap: balance; }
.hb-wa2-sub { margin: 16px auto 0; max-width: 58ch; color: var(--soft); font-size: 17px; line-height: 1.6; text-wrap: pretty; }
.hb-wa2-tabs { display: grid; grid-template-columns: repeat(var(--hb-wa2-n), minmax(0, 1fr)); gap: 10px; margin-bottom: 12px; }
.hb-wa2-tab { position: relative; display: grid; gap: 10px; padding: 6px 6px 14px; border: 1px solid var(--line); border-radius: 16px; background: #fff; color: inherit; font: inherit; text-align: left; cursor: pointer; transition: border-color .3s ease, transform .3s cubic-bezier(.22, 1, .36, 1), box-shadow .3s ease; }
.hb-wa2-tab:hover { transform: translate3d(0, -2px, 0); border-color: color-mix(in srgb, var(--ink) 18%, transparent); }
.hb-wa2-tab[aria-selected="true"] { border-color: color-mix(in srgb, var(--ink) 24%, transparent); box-shadow: 0 18px 30px -20px rgb(11 11 18 / .35); }
.hb-wa2-tab:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.hb-wa2-mini { position: relative; display: block; overflow: hidden; aspect-ratio: 16 / 10; border-radius: 11px; background: var(--panel); filter: saturate(.35); opacity: .8; transition: filter .3s ease, opacity .3s ease; }
.hb-wa2-mini img { width: 100%; height: 100%; object-fit: cover; display: block; }
.hb-wa2-tab[aria-selected="true"] .hb-wa2-mini, .hb-wa2-tab:hover .hb-wa2-mini { filter: none; opacity: 1; }
.hb-wa2-tlabel { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; padding: 0 6px; font-size: 14px; font-weight: 600; line-height: 1.25; }
.hb-wa2-tlabel small { color: var(--mute); font-family: var(--mono); font-size: 11px; font-weight: 500; }
.hb-wa2-prog { position: absolute; left: 12px; right: 12px; bottom: 6px; height: 2px; overflow: hidden; border-radius: 2px; background: var(--line); opacity: 0; }
.hb-wa2-tab[aria-selected="true"] .hb-wa2-prog { opacity: 1; }
.hb-wa2-prog i { display: block; height: 100%; background: var(--accent); transform-origin: left; transform: scaleX(1); }
.hb-wa2[data-auto="true"] .hb-wa2-prog i { animation: hb-wa2-fill var(--hb-wa2-t) linear both; }
.hb-wa2[data-paused="true"] .hb-wa2-prog i { animation-play-state: paused; }
.hb-wa2-stage { display: grid; grid-template-columns: minmax(0, 1.65fr) minmax(0, 1fr); gap: 12px; }
.hb-wa2-view { position: relative; display: flex; flex-direction: column; justify-content: center; overflow: hidden; padding: clamp(12px, 2cqi, 22px); border: 1px solid var(--line); border-radius: 22px; background: var(--panel); }
.hb-wa2-view figure { margin: 0; }
.hb-wa2-zoom { transform-origin: var(--hb-wa2-x) 0; animation: hb-wa2-zoom .6s cubic-bezier(.22, 1, .36, 1) both; }
.hb-wa2-copy { display: flex; flex-direction: column; justify-content: space-between; gap: 28px; padding: clamp(22px, 3cqi, 34px); border-radius: 22px; background: var(--ink); color: #f3f3f6; }
.hb-wa2-copy > div { animation: hb-wa2-fade .5s cubic-bezier(.22, 1, .36, 1) both; }
.hb-wa2-copy h3 { margin: 0; font-family: var(--display); font-size: clamp(22px, 2.4cqi, 30px); font-weight: 600; line-height: 1.12; letter-spacing: -.02em; text-wrap: balance; }
.hb-wa2-copy p { margin: 14px 0 0; color: rgb(243 243 246 / .68); font-size: 16px; line-height: 1.65; text-wrap: pretty; }
.hb-wa2-foot { padding-top: 18px; border-top: 1px solid rgb(255 255 255 / .12); color: rgb(243 243 246 / .62); font-size: 14px; line-height: 1.5; }
.hb-wa2-foot b { color: #fff; font-weight: 600; }
/* Side by side only where the media and the card come out the same height; narrower, one under the other */
@container (max-width: 1150px) {
  .hb-wa2-stage { grid-template-columns: minmax(0, 1fr); }
  .hb-wa2-zoom { width: 100%; max-width: 700px; margin-inline: auto; }
}
@container (max-width: 900px) {
  .hb-wa2-tabs { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; padding: 2px 2px 6px; margin: 0 -2px 10px; }
  .hb-wa2-tabs::-webkit-scrollbar { display: none; }
  .hb-wa2-tab { flex: 0 0 152px; scroll-snap-align: start; }
}
@media (prefers-reduced-motion: reduce) {
  .hb-wa2 *, .hb-wa2 *::before, .hb-wa2 *::after { animation: none !important; transition: none !important; }
}
`;

export function FeaturesLiveTabs({
  title,
  subtitle,
  items,
  defaultValue = 0,
  onChange,
  autoPlay = true,
  interval = 7000,
  headingId,
  className,
  style,
  ...rest
}: FeaturesLiveTabsProps) {
  const [active, setActive] = React.useState(defaultValue);
  const [hold, setHold] = React.useState(false);
  const [picked, setPicked] = React.useState(false);
  const [seen, setSeen] = React.useState(false);
  const reduce = useReducedMotion();
  const root = React.useRef<HTMLElement>(null);
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const tabsId = React.useId();

  React.useEffect(() => {
    const el = root.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setSeen(Boolean(e?.isIntersecting)), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = autoPlay && !picked && !reduce;

  const go = (i: number, opts: { focus?: boolean; user?: boolean } = {}) => {
    const n = (i + items.length) % items.length;
    setActive(n);
    if (opts.user) setPicked(true);
    onChange?.(n);
    if (opts.focus) refs.current[n]?.focus();
    const tab = refs.current[n];
    const row = tab?.parentElement;
    if (tab && row && row.scrollWidth > row.clientWidth) row.scrollTo({ left: tab.offsetLeft - 8, behavior: reduce ? "auto" : "smooth" });
  };

  const onKey = (e: React.KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: items.length - 1 };
    const to = keys[e.key];
    if (to === undefined) return;
    e.preventDefault();
    go(to, { focus: true, user: true });
  };

  const item = items[active]!;

  return (
    <section
      ref={root}
      className={["hb-wa2", className].filter(Boolean).join(" ")}
      data-auto={running}
      data-paused={hold || !seen}
      style={{ "--hb-wa2-n": items.length, "--hb-wa2-t": `${interval}ms`, "--hb-wa2-x": `${(((active + 0.5) / items.length) * 100).toFixed(2)}%`, ...style } as React.CSSProperties}
      {...rest}
    >
      <style href="hb-features-live-tabs" precedence="default">
        {css}
      </style>
      <div onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
        <div className="hb-wa2-head">
          <h2 id={headingId} className="hb-wa2-title">
            {title}
          </h2>
          {subtitle ? <p className="hb-wa2-sub">{subtitle}</p> : null}
        </div>
        <div className="hb-wa2-tabs" role="tablist" aria-label={title} onKeyDown={onKey}>
          {items.map((it, i) => (
            <button
              key={it.label}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${tabsId}-t${i}`}
              aria-selected={i === active}
              aria-controls={`${tabsId}-p`}
              tabIndex={i === active ? 0 : -1}
              className="hb-wa2-tab"
              onClick={() => go(i, { user: true })}
            >
              <span className="hb-wa2-mini" aria-hidden="true">
                {it.mini}
              </span>
              <span className="hb-wa2-tlabel">
                {it.label}
                <small>{String(i + 1).padStart(2, "0")}</small>
              </span>
              <span className="hb-wa2-prog" aria-hidden="true">
                {i === active && <i key={active} onAnimationEnd={() => running && go(active + 1)} />}
              </span>
            </button>
          ))}
        </div>
        {/* Playing a file in the panel stops the tour, so it doesn't move on mid-clip. */}
        <div className="hb-wa2-stage" role="tabpanel" id={`${tabsId}-p`} aria-labelledby={`${tabsId}-t${active}`} onPlayCapture={() => setPicked(true)}>
          <div className="hb-wa2-view">
            <div key={active} className="hb-wa2-zoom">
              {item.view}
            </div>
          </div>
          <div className="hb-wa2-copy">
            <div key={active}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              {item.detail}
            </div>
            {item.foot ? <div className="hb-wa2-foot">{item.foot}</div> : null}
          </div>
        </div>
      </div>
    </section>
  );
}
