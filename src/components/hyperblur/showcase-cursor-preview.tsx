"use client";

// Hyperblur: Showcase Cursor Preview (MIT), https://hyperblur.dev/effects/showcase-cursor-preview
// Changed for takewon.com: the drawn art is a slot for a real picture of what each item makes,
// the list is light on the site tokens, long names wrap instead of being cut off, and the
// header is the page's own.

import * as React from "react";

export interface CursorPreviewItem {
  name: string;
  /** The line under the name. */
  line: string;
  /** Small text at the end of the row. */
  meta?: string;
  href: string;
  /** The picture in the card that follows the pointer, and in the row on a phone. */
  art: React.ReactNode;
}

export interface ShowcaseCursorPreviewProps extends React.HTMLAttributes<HTMLDivElement> {
  items: CursorPreviewItem[];
  /** The words on the card that follows the pointer. */
  cardLabel?: string;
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
.hb-we1-name { display: block; max-width: 30ch; font-family: var(--display); font-size: clamp(21px, 2.5cqi, 30px); font-weight: 600; line-height: 1.08; letter-spacing: -.03em; text-wrap: balance; transition: transform .5s cubic-bezier(.2,.8,.2,1); }
.hb-we1-row[data-on="true"] .hb-we1-name { transform: translateX(12px); }
.hb-we1-tag { display: block; margin-top: 8px; color: var(--soft); font-size: 15px; line-height: 1.5; }
.hb-we1-meta { display: flex; align-items: center; gap: clamp(14px, 3cqi, 32px); color: var(--mute); font-size: 14px; }
.hb-we1-meta span { white-space: nowrap; }
.hb-we1-arrow { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%; box-shadow: inset 0 0 0 1px var(--line); transition: background .3s ease, color .3s ease, transform .45s cubic-bezier(.2,.8,.2,1); }
.hb-we1-arrow svg { width: 14px; height: 14px; }
.hb-we1-row[data-on="true"] .hb-we1-arrow { background: var(--ink); color: #fff; transform: rotate(-45deg); box-shadow: none; }
.hb-we1-float { position: absolute; z-index: 3; width: clamp(240px, 30cqi, 360px); aspect-ratio: 4 / 3; pointer-events: none; left: var(--hb-we1-x, 70%); top: var(--hb-we1-y, 50%); transform: translate(-50%, -50%); will-change: left, top; }
.hb-we1-card { position: absolute; inset: 0; overflow: hidden; border-radius: 16px; background: var(--ink); box-shadow: 0 30px 60px -24px rgb(11 11 18 / .55), 0 0 0 1px rgb(11 11 18 / .08); transform: scale(.4) rotate(var(--hb-we1-tilt, 0deg)); opacity: 0; transition: transform .5s cubic-bezier(.2,.9,.25,1.15), opacity .3s ease; }
.hb-we1-wrap[data-active="true"] .hb-we1-card { transform: scale(1) rotate(var(--hb-we1-tilt, 0deg)); opacity: 1; }
.hb-we1-art { position: absolute; inset: 0; clip-path: inset(100% 0 0 0); transition: clip-path .6s cubic-bezier(.7,0,.2,1); }
.hb-we1-art[data-on="true"] { clip-path: inset(0 0 0 0); z-index: 1; }
.hb-we1-art img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.hb-we1-art[data-on="true"] img { animation: hb-we1-push 1.2s cubic-bezier(.2,.8,.2,1) both; }
.hb-we1-label { position: absolute; left: 12px; bottom: 12px; z-index: 2; display: inline-flex; align-items: center; height: 30px; padding: 0 12px; border-radius: 999px; background: rgb(11 11 18 / .72); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); color: #fff; font-size: 12.5px; font-weight: 500; }
@keyframes hb-we1-push { from { transform: scale(1.14); } to { transform: scale(1); } }
@container (max-width: 720px) { .hb-we1-metatext { display: none; } }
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

function followStep(f: HTMLDivElement | null, p: Point & { vx: number }, t: Point) {
  if (!f) return false;
  const nx = p.x + (t.x - p.x) * 0.14;
  const ny = p.y + (t.y - p.y) * 0.14;
  p.vx = nx - p.x;
  p.x = nx;
  p.y = ny;
  const tilt = Math.max(-8, Math.min(8, p.vx * 0.6));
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

export function ShowcaseCursorPreview({ items, cardLabel = "Open its page", className, ...rest }: ShowcaseCursorPreviewProps) {
  const [active, setActive] = React.useState<number | null>(null);
  const listRef = React.useRef<HTMLDivElement | null>(null);
  const floatRef = React.useRef<HTMLDivElement | null>(null);
  const target = React.useRef({ x: 0, y: 0, set: false });
  const pos = React.useRef({ x: 0, y: 0, vx: 0 });
  const raf = React.useRef(0);

  const moveTo = React.useCallback((x: number, y: number, instant: boolean) => {
    target.current = { x, y, set: true };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (instant || reduce) {
      pos.current = { x, y, vx: 0 };
      floatRef.current?.style.setProperty("--hb-we1-x", `${x.toFixed(1)}px`);
      floatRef.current?.style.setProperty("--hb-we1-y", `${y.toFixed(1)}px`);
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
    moveTo(e.clientX - r.left, e.clientY - r.top, !target.current.set);
  };

  const onFocusRow = (i: number, el: HTMLElement) => {
    setActive(i);
    const list = listRef.current;
    if (!list) return;
    const lr = list.getBoundingClientRect();
    const rr = el.getBoundingClientRect();
    moveTo(lr.width * 0.7, rr.top - lr.top + rr.height / 2, !target.current.set);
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
            <span className="hb-we1-label">{cardLabel}</span>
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
                  if (e.pointerType !== "touch") setActive(i);
                }}
                onFocus={(e) => onFocusRow(i, e.currentTarget)}
                onBlur={() => setActive(null)}
              >
                <span className="hb-we1-idx">{String(i + 1).padStart(2, "0")}</span>
                <span className="hb-we1-thumb" aria-hidden="true">
                  <span className="hb-we1-art" data-on="true">
                    {p.art}
                  </span>
                </span>
                <span style={{ minWidth: 0 }}>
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
