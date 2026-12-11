"use client";

// Hyperblur: Showcase Cursor Preview (MIT), https://hyperblur.dev/effects/showcase-cursor-preview
// Changed for takewon.com: the drawn art is a slot for a real video or picture of what each item
// makes, and a video plays only while its row is pointed at. The card rides beside the row in the
// open space between the words and the step count, so it never covers any text, and shows the
// whole frame. The list is light on the site tokens and long names wrap instead of being cut off.

import * as React from "react";

export interface CursorPreviewItem {
  name: string;
  /** The line under the name. */
  line: string;
  /** Small text at the end of the row. */
  meta?: string;
  href: string;
  /** What it makes, in the card beside the row and in the row on a phone. A muted video plays
   * only while its row is active. */
  art: React.ReactNode;
}

export interface ShowcaseCursorPreviewProps extends React.HTMLAttributes<HTMLDivElement> {
  items: CursorPreviewItem[];
}

const css = `
.hb-we1 { container-type: inline-size; color: var(--ink); }
.hb-we1 *, .hb-we1 *::before, .hb-we1 *::after { box-sizing: border-box; }
.hb-we1-wrap { position: relative; }
.hb-we1-list { position: relative; margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--line); }
.hb-we1-item { border-bottom: 1px solid var(--line); }
.hb-we1-row { position: relative; display: grid; grid-template-columns: 48px minmax(0, 1fr) auto; align-items: center; gap: 16px; padding: clamp(18px, 2.4cqi, 26px) 4px; color: inherit; text-decoration: none; outline: none; transition: opacity .35s ease; }
.hb-we1-row::after { content: ""; position: absolute; left: 0; right: 0; bottom: -1px; height: 1px; background: var(--ink); transform: scaleX(0); transform-origin: left; transition: transform .6s cubic-bezier(.2,.8,.2,1); }
.hb-we1-wrap[data-active="true"] .hb-we1-row { opacity: .38; }
.hb-we1-wrap[data-active="true"] .hb-we1-row[data-on="true"] { opacity: 1; }
.hb-we1-row[data-on="true"]::after { transform: scaleX(1); }
.hb-we1-row:focus-visible { box-shadow: inset 0 0 0 2px var(--accent); border-radius: 6px; }
.hb-we1-idx { color: var(--mute); font-family: var(--mono); font-size: 12px; letter-spacing: .04em; }
.hb-we1-thumb { display: none; position: relative; width: 56px; height: 56px; overflow: hidden; border-radius: 12px; background: var(--panel); }
.hb-we1-text { display: block; max-width: min(100%, 25em); }
.hb-we1-name { display: block; font-family: var(--display); font-size: clamp(21px, 2.5cqi, 30px); font-weight: 600; line-height: 1.08; letter-spacing: -.03em; text-wrap: balance; transition: transform .5s cubic-bezier(.2,.8,.2,1); }
.hb-we1-row[data-on="true"] .hb-we1-name { transform: translateX(12px); }
.hb-we1-tag { display: block; margin-top: 8px; color: var(--soft); font-size: 15px; line-height: 1.5; text-wrap: pretty; }
.hb-we1-meta { display: flex; align-items: center; gap: clamp(14px, 3cqi, 32px); color: var(--mute); font-size: 14px; }
.hb-we1-meta span { white-space: nowrap; }
.hb-we1-arrow { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%; box-shadow: inset 0 0 0 1px var(--line); transition: background .3s ease, color .3s ease, transform .45s cubic-bezier(.2,.8,.2,1); }
.hb-we1-arrow svg { width: 14px; height: 14px; }
.hb-we1-row[data-on="true"] .hb-we1-arrow { background: var(--ink); color: #fff; transform: rotate(-45deg); box-shadow: none; }
.hb-we1-float { position: absolute; z-index: 3; width: var(--hb-we1-w, clamp(220px, 30cqi, 340px)); aspect-ratio: 16 / 9; pointer-events: none; left: var(--hb-we1-x, 62%); top: var(--hb-we1-y, 50%); transform: translate(-50%, -50%); will-change: top; }
.hb-we1-card { position: absolute; inset: 0; overflow: hidden; border-radius: 16px; background: var(--ink); box-shadow: 0 24px 48px -24px rgb(11 11 18 / .5); transform: scale(.6); opacity: 0; transition: transform .5s cubic-bezier(.2,.9,.25,1.15), opacity .3s ease; }
.hb-we1-wrap[data-active="true"] .hb-we1-card { transform: scale(1); opacity: 1; }
.hb-we1-art { position: absolute; inset: 0; clip-path: inset(100% 0 0 0); transition: clip-path .6s cubic-bezier(.7,0,.2,1); }
.hb-we1-art[data-on="true"] { clip-path: inset(0 0 0 0); z-index: 1; }
.hb-we1-art img, .hb-we1-art video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; }
.hb-we1-thumb .hb-we1-art img, .hb-we1-thumb .hb-we1-art video { object-fit: cover; }
@container (max-width: 860px) { .hb-we1-metatext { display: none; } }
@container (max-width: 560px) {
  .hb-we1-float, .hb-we1-idx { display: none; }
  .hb-we1-thumb { display: block; }
  .hb-we1-row { grid-template-columns: 56px minmax(0, 1fr) auto; gap: 14px; }
  .hb-we1-wrap[data-active="true"] .hb-we1-row { opacity: 1; }
  .hb-we1-row[data-on="true"] .hb-we1-name { transform: none; }
  .hb-we1-thumb .hb-we1-art { clip-path: none; }
  .hb-we1-tag { font-size: 14px; }
}
@media (prefers-reduced-motion: reduce) {
  .hb-we1 *, .hb-we1 *::before, .hb-we1 *::after { transition: none !important; animation: none !important; }
}
`;

/** Eases the card's height on the page toward the active row. */
function followStep(f: HTMLDivElement | null, p: { y: number }, t: number) {
  if (!f) return false;
  p.y += (t - p.y) * 0.18;
  f.style.setProperty("--hb-we1-y", `${p.y.toFixed(1)}px`);
  return Math.abs(t - p.y) > 0.3;
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ShowcaseCursorPreview({ items, className, ...rest }: ShowcaseCursorPreviewProps) {
  const [active, setActive] = React.useState<number | null>(null);
  const listRef = React.useRef<HTMLDivElement | null>(null);
  const floatRef = React.useRef<HTMLDivElement | null>(null);
  const target = React.useRef<number | null>(null);
  const pos = React.useRef({ y: 0 });
  const raf = React.useRef(0);

  /** Puts the card in the open space between the longest words and the step counts, beside the row. */
  const place = React.useCallback((row: HTMLElement) => {
    const list = listRef.current;
    const f = floatRef.current;
    if (!list || !f) return;
    const lr = list.getBoundingClientRect();
    let textRight = 0;
    let metaLeft = lr.width;
    list.querySelectorAll<HTMLElement>(".hb-we1-text").forEach((el) => {
      textRight = Math.max(textRight, el.getBoundingClientRect().right - lr.left + 12);
    });
    list.querySelectorAll<HTMLElement>(".hb-we1-meta").forEach((el) => {
      metaLeft = Math.min(metaLeft, el.getBoundingClientRect().left - lr.left);
    });
    const gap = 24;
    const room = metaLeft - textRight - gap * 2;
    const w = Math.max(200, Math.min(340, room));
    f.style.setProperty("--hb-we1-w", `${w.toFixed(0)}px`);
    f.style.setProperty("--hb-we1-x", `${(textRight + gap + Math.max(w, room) / 2).toFixed(1)}px`);
    const h = (w * 9) / 16;
    const rr = row.getBoundingClientRect();
    const y = Math.max(h / 2, Math.min(lr.height - h / 2, rr.top - lr.top + rr.height / 2));
    const first = target.current === null;
    target.current = y;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (first || reduce) {
      pos.current.y = y;
      f.style.setProperty("--hb-we1-y", `${y.toFixed(1)}px`);
      return;
    }
    if (!raf.current) {
      const loop = () => {
        raf.current = followStep(floatRef.current, pos.current, target.current ?? 0) ? requestAnimationFrame(loop) : 0;
      };
      raf.current = requestAnimationFrame(loop);
    }
  }, []);

  React.useEffect(() => () => cancelAnimationFrame(raf.current), []);

  // Only the active row's video plays, from the start; the rest wait on their first frame.
  React.useEffect(() => {
    const f = floatRef.current;
    if (!f) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    f.querySelectorAll<HTMLElement>(".hb-we1-art").forEach((art, i) => {
      const v = art.querySelector("video");
      if (!v) return;
      if (i === active && !reduce) {
        v.currentTime = 0;
        v.play()?.catch(() => {});
      } else if (!v.paused) {
        v.pause();
      }
    });
  }, [active]);

  const pick = (i: number, row: HTMLElement) => {
    setActive(i);
    place(row);
  };

  return (
    <div className={["hb-we1", className].filter(Boolean).join(" ")} {...rest}>
      <style href="hb-showcase-cursor-preview" precedence="default">
        {css}
      </style>
      <div
        ref={listRef}
        className="hb-we1-wrap"
        data-active={active !== null ? "true" : "false"}
        onPointerLeave={(e) => {
          if (e.pointerType !== "touch") setActive(null);
        }}
      >
        <div ref={floatRef} className="hb-we1-float" aria-hidden="true">
          <div className="hb-we1-card">
            {items.map((p, i) => (
              <div key={p.name} className="hb-we1-art" data-on={active === i ? "true" : "false"}>
                {p.art}
              </div>
            ))}
          </div>
        </div>
        <ul className="hb-we1-list">
          {items.map((p, i) => (
            <li key={p.name} className="hb-we1-item">
              <a
                className="hb-we1-row"
                href={p.href}
                data-on={active === i ? "true" : "false"}
                onPointerEnter={(e) => {
                  if (e.pointerType !== "touch") pick(i, e.currentTarget);
                }}
                onFocus={(e) => pick(i, e.currentTarget)}
                onBlur={() => setActive(null)}
              >
                <span className="hb-we1-idx">{String(i + 1).padStart(2, "0")}</span>
                <span className="hb-we1-thumb" aria-hidden="true">
                  <span className="hb-we1-art" data-on="true">
                    {p.art}
                  </span>
                </span>
                <span className="hb-we1-text" style={{ minWidth: 0 }}>
                  <span className="hb-we1-name">{p.name}</span>
                  <span className="hb-we1-tag">{p.line}</span>
                </span>
                <span className="hb-we1-meta">
                  {p.meta ? <span className="hb-we1-metatext">{p.meta}</span> : null}
                  <span className="hb-we1-arrow" aria-hidden="true">
                    <Arrow />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
