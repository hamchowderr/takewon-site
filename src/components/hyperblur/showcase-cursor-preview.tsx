"use client";

// Hyperblur: Showcase Cursor Preview (MIT), https://hyperblur.dev/effects/showcase-cursor-preview
// Changed for takewon.com: the drawn art is a slot for a real video or picture of what each item
// makes, and a video plays only while its row is pointed at. The card follows the pointer, sitting
// just to its right so the words under the pointer stay readable, and shows the whole frame. A row
// opens the item (onOpen) instead of leaving the page. The list is light on the site tokens and
// long names wrap instead of being cut off.

import * as React from "react";

export interface CursorPreviewItem {
  name: string;
  /** The line under the name. */
  line: string;
  /** Small text at the end of the row. */
  meta?: string;
  /** What it makes, in the card beside the row and in the row on a phone. A muted video plays
   * only while its row is active. */
  art: React.ReactNode;
}

export interface ShowcaseCursorPreviewProps extends React.HTMLAttributes<HTMLDivElement> {
  items: CursorPreviewItem[];
  /** Called with a row's index when it is clicked or picked with the keyboard. */
  onOpen: (index: number) => void;
}

const css = `
.hb-we1 { container-type: inline-size; color: var(--ink); }
.hb-we1 *, .hb-we1 *::before, .hb-we1 *::after { box-sizing: border-box; }
.hb-we1-wrap { position: relative; }
.hb-we1-list { position: relative; margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--line); }
.hb-we1-item { border-bottom: 1px solid var(--line); }
.hb-we1-row { position: relative; display: grid; width: 100%; border: 0; background: none; font: inherit; text-align: left; cursor: pointer; grid-template-columns: 48px minmax(0, 1fr) auto; align-items: center; gap: 16px; padding: clamp(18px, 2.4cqi, 26px) 4px; color: inherit; text-decoration: none; outline: none; transition: opacity .35s ease; }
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
.hb-we1-float { position: absolute; z-index: 3; width: var(--hb-we1-w, clamp(220px, 30cqi, 340px)); aspect-ratio: 16 / 9; pointer-events: none; left: var(--hb-we1-x, 62%); top: var(--hb-we1-y, 50%); transform: translate(0, -50%); will-change: left, top; }
.hb-we1-card { position: absolute; inset: 0; overflow: hidden; border-radius: 16px; background: var(--ink); box-shadow: 0 24px 48px -24px rgb(11 11 18 / .5); transform: scale(.6) rotate(var(--hb-we1-tilt, 0deg)); transform-origin: left center; opacity: 0; transition: transform .5s cubic-bezier(.2,.9,.25,1.15), opacity .3s ease; }
.hb-we1-wrap[data-active="true"] .hb-we1-card { transform: scale(1) rotate(var(--hb-we1-tilt, 0deg)); opacity: 1; }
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

type Point = { x: number; y: number };

/** Eases the card toward the pointer, leaning a little into the way it moves. */
function followStep(f: HTMLDivElement | null, p: Point & { vx: number }, t: Point) {
  if (!f) return false;
  const nx = p.x + (t.x - p.x) * 0.16;
  const ny = p.y + (t.y - p.y) * 0.16;
  p.vx = nx - p.x;
  p.x = nx;
  p.y = ny;
  const tilt = Math.max(-6, Math.min(6, p.vx * 0.5));
  f.style.setProperty("--hb-we1-x", `${p.x.toFixed(1)}px`);
  f.style.setProperty("--hb-we1-y", `${p.y.toFixed(1)}px`);
  f.style.setProperty("--hb-we1-tilt", `${tilt.toFixed(2)}deg`);
  if (Math.abs(t.x - p.x) > 0.3 || Math.abs(t.y - p.y) > 0.3) return true;
  f.style.setProperty("--hb-we1-tilt", "0deg");
  return false;
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ShowcaseCursorPreview({ items, onOpen, className, ...rest }: ShowcaseCursorPreviewProps) {
  const [active, setActive] = React.useState<number | null>(null);
  const listRef = React.useRef<HTMLDivElement | null>(null);
  const floatRef = React.useRef<HTMLDivElement | null>(null);
  const target = React.useRef<Point & { set: boolean }>({ x: 0, y: 0, set: false });
  const pos = React.useRef({ x: 0, y: 0, vx: 0 });
  const raf = React.useRef(0);

  /** Sends the card to just right of (x, y), kept inside the list. */
  const moveTo = React.useCallback((px: number, py: number) => {
    const list = listRef.current;
    const f = floatRef.current;
    if (!list || !f) return;
    const lw = list.clientWidth;
    const lh = list.clientHeight;
    const w = f.offsetWidth || 300;
    const h = f.offsetHeight || 170;
    const gap = 28;
    // Right of the pointer; when there is no room on the right, the left of it.
    const x = px + gap + w <= lw ? px + gap : Math.max(0, px - gap - w);
    const y = Math.max(h / 2, Math.min(lh - h / 2, py));
    const first = !target.current.set;
    target.current = { x, y, set: true };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (first || reduce) {
      pos.current = { x, y, vx: 0 };
      f.style.setProperty("--hb-we1-x", `${x.toFixed(1)}px`);
      f.style.setProperty("--hb-we1-y", `${y.toFixed(1)}px`);
      return;
    }
    if (!raf.current) {
      const loop = () => {
        raf.current = followStep(floatRef.current, pos.current, target.current) ? requestAnimationFrame(loop) : 0;
      };
      raf.current = requestAnimationFrame(loop);
    }
  }, []);

  React.useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    moveTo(e.clientX - r.left, e.clientY - r.top);
  };

  // From the keyboard, the card sits beside the row's words.
  const onFocusRow = (i: number, row: HTMLElement) => {
    setActive(i);
    const list = listRef.current;
    if (!list) return;
    const lr = list.getBoundingClientRect();
    const text = row.querySelector(".hb-we1-text")?.getBoundingClientRect();
    const rr = row.getBoundingClientRect();
    moveTo((text ? text.right : rr.left + rr.width * 0.4) - lr.left, rr.top - lr.top + rr.height / 2);
  };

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

  return (
    <div className={["hb-we1", className].filter(Boolean).join(" ")} {...rest}>
      <style href="hb-showcase-cursor-preview" precedence="default">
        {css}
      </style>
      <div
        ref={listRef}
        className="hb-we1-wrap"
        data-active={active !== null ? "true" : "false"}
        onPointerMove={onMove}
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
              <button
                type="button"
                className="hb-we1-row"
                aria-haspopup="dialog"
                data-on={active === i ? "true" : "false"}
                onClick={() => onOpen(i)}
                onPointerEnter={(e) => {
                  if (e.pointerType !== "touch") setActive(i);
                }}
                onFocus={(e) => {
                  if (e.currentTarget.matches(":focus-visible")) onFocusRow(i, e.currentTarget);
                }}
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
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
