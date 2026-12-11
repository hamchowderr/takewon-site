"use client";

// Hyperblur: How Sticky Scroll (MIT), https://hyperblur.dev/effects/how-sticky-scroll
// Changed for takewon.com: the drawn inbox is replaced by a slot per step (a real screen
// recording), the browser bar shows each step's address, the glow behind the window is gone, and
// colours come from the site tokens.

import * as React from "react";

export interface HowStickyScrollStep {
  title: string;
  description: string;
  points?: string[];
  /** What the window shows for this step. */
  screen: (active: boolean) => React.ReactNode;
  /** The address in the window's bar for this step. */
  address: string;
}

export interface HowStickyScrollProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title: string;
  subtitle?: string;
  steps: HowStickyScrollStep[];
  headingId?: string;
}

const css = `
.hb-kh2 { position: relative; width: 100%; container-type: inline-size; color: #f3f3f6; }
.hb-kh2 *, .hb-kh2 *::before, .hb-kh2 *::after { box-sizing: border-box; }
.hb-kh2-head { max-width: 640px; }
.hb-kh2-title { margin: 0; font-family: var(--display); font-size: clamp(2rem, 4.4cqw, 3.25rem); font-weight: 600; line-height: 1.04; letter-spacing: -.035em; text-wrap: balance; }
.hb-kh2-sub { margin: 16px 0 0; color: rgb(243 243 246 / .66); font-size: 17px; line-height: 1.6; text-wrap: pretty; }
.hb-kh2-body { display: flex; flex-direction: column; gap: 28px; margin-top: 40px; }
.hb-kh2-steps { display: flex; flex-direction: column; gap: 12px; margin: 0; padding: 0; list-style: none; }
.hb-kh2-step { position: relative; display: block; width: 100%; margin: 0; padding: 18px 18px 20px 24px; border: 1px solid rgb(255 255 255 / .08); border-radius: 16px; background: transparent; color: inherit; font: inherit; text-align: left; cursor: pointer; opacity: .74; transition: opacity .35s ease, background-color .35s ease, border-color .35s ease; }
.hb-kh2-step::before { content: ""; position: absolute; top: 20px; bottom: 20px; left: 0; width: 2px; border-radius: 2px; background: #b9adff; transform: scaleY(0); transition: transform .4s cubic-bezier(.2, .8, .2, 1); }
.hb-kh2-step:hover { opacity: .8; }
.hb-kh2-step[data-active="true"] { opacity: 1; border-color: rgb(255 255 255 / .12); background: rgb(255 255 255 / .03); }
.hb-kh2-step[data-active="true"]::before { transform: scaleY(1); }
.hb-kh2-step:focus-visible { outline: 2px solid #b9adff; outline-offset: 2px; }
.hb-kh2-num { color: rgb(243 243 246 / .55); font-family: var(--mono); font-size: 12px; letter-spacing: .04em; font-variant-numeric: tabular-nums; }
.hb-kh2-step[data-active="true"] .hb-kh2-num { color: #b9adff; }
.hb-kh2-name { display: block; margin-top: 8px; font-family: var(--display); font-size: 22px; font-weight: 600; letter-spacing: -.02em; }
.hb-kh2-desc { display: block; margin-top: 8px; color: rgb(243 243 246 / .7); font-size: 16px; line-height: 1.6; text-wrap: pretty; }
.hb-kh2-points { display: grid; gap: 8px; margin: 14px 0 0; padding: 0; list-style: none; }
.hb-kh2-point { display: flex; align-items: flex-start; gap: 10px; color: rgb(243 243 246 / .82); font-size: 15px; line-height: 1.45; }
.hb-kh2-points svg { flex: none; width: 16px; height: 16px; margin-top: 2px; fill: none; stroke: #b9adff; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.hb-kh2-stage { position: relative; min-width: 0; }
.hb-kh2-mock { position: relative; overflow: hidden; border: 1px solid rgb(255 255 255 / .1); border-radius: 18px; background: #16161f; box-shadow: 0 40px 80px -40px rgb(0 0 0 / .9); }
.hb-kh2-bar { position: relative; display: flex; align-items: center; gap: 10px; height: 42px; padding: 0 14px; border-bottom: 1px solid rgb(255 255 255 / .08); }
.hb-kh2-dots { display: flex; gap: 6px; }
.hb-kh2-dots i { width: 9px; height: 9px; border-radius: 50%; background: rgb(255 255 255 / .16); }
.hb-kh2-url { flex: 1; min-width: 0; overflow: hidden; color: rgb(243 243 246 / .6); font-size: 12.5px; text-align: center; white-space: nowrap; text-overflow: ellipsis; }
.hb-kh2-progress { display: flex; gap: 4px; }
.hb-kh2-progress i { width: 18px; height: 3px; border-radius: 2px; background: rgb(255 255 255 / .14); transition: background-color .3s ease; }
.hb-kh2-progress i[data-on="true"] { background: #b9adff; }
.hb-kh2-panes { position: relative; aspect-ratio: 16 / 10; background: #fff; }
.hb-kh2-pane { position: absolute; inset: 0; opacity: 0; visibility: hidden; transform: translate3d(0, 12px, 0) scale(.985); transition: opacity .45s ease, transform .55s cubic-bezier(.2, .8, .2, 1), visibility 0s linear .45s; }
.hb-kh2-pane[data-active="true"] { opacity: 1; visibility: visible; transform: none; transition: opacity .45s ease .08s, transform .55s cubic-bezier(.2, .8, .2, 1) .08s, visibility 0s; }
@container (min-width: 880px) {
  .hb-kh2-body { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); align-items: start; gap: 56px; margin-top: 48px; }
  .hb-kh2-steps { gap: 0; padding: 4px 0 14vh; }
  .hb-kh2-steps > li { min-height: 52vh; }
  .hb-kh2-steps > li:first-child { min-height: 36vh; }
  .hb-kh2-step { border-color: transparent; }
  .hb-kh2-step[data-active="true"] { border-color: transparent; background: transparent; }
  .hb-kh2-stage { position: sticky; top: max(88px, calc(50vh - 22cqw)); }
}
@container (max-width: 879px) {
  .hb-kh2-body { flex-direction: column-reverse; }
  .hb-kh2-steps > li { min-height: 46vh; }
  .hb-kh2-stage { position: sticky; top: 72px; z-index: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .hb-kh2 *, .hb-kh2 *::before, .hb-kh2 *::after { animation: none !important; transition: none !important; }
}
`;

function Check() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3.5 8.5l3 3 6-7" />
    </svg>
  );
}

export function HowStickyScroll({ title, subtitle, steps, headingId, className, style, ...rest }: HowStickyScrollProps) {
  const [active, setActive] = React.useState(0);
  const itemRefs = React.useRef<(HTMLLIElement | null)[]>([]);

  React.useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const nodes = itemRefs.current.filter((n): n is HTMLLIElement => Boolean(n));
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const i = Number((entry.target as HTMLElement).dataset.index);
          if (!Number.isNaN(i)) setActive(i);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [steps.length]);

  return (
    <section className={["hb-kh2", className].filter(Boolean).join(" ")} style={style} {...rest}>
      <style href="hb-how-sticky-scroll" precedence="default">
        {css}
      </style>
      <header className="hb-kh2-head">
        <h2 id={headingId} className="hb-kh2-title">
          {title}
        </h2>
        {subtitle ? <p className="hb-kh2-sub">{subtitle}</p> : null}
      </header>
      <div className="hb-kh2-body">
        <ol className="hb-kh2-steps">
          {steps.map((step, i) => (
            <li
              key={step.title}
              data-index={i}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
            >
              <button type="button" className="hb-kh2-step" data-active={active === i ? "true" : "false"} aria-current={active === i ? "step" : undefined} onClick={() => setActive(i)}>
                <span className="hb-kh2-num">
                  {String(i + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
                </span>
                <span className="hb-kh2-name">{step.title}</span>
                <span className="hb-kh2-desc">{step.description}</span>
                {step.points?.length ? (
                  <span className="hb-kh2-points" role="list">
                    {step.points.map((p) => (
                      <span key={p} role="listitem" className="hb-kh2-point">
                        <Check />
                        {p}
                      </span>
                    ))}
                  </span>
                ) : null}
              </button>
            </li>
          ))}
        </ol>
        <div className="hb-kh2-stage">
          <div className="hb-kh2-mock">
            <div className="hb-kh2-bar">
              <span className="hb-kh2-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="hb-kh2-url">{steps[active]?.address}</span>
              <span className="hb-kh2-progress" aria-hidden="true">
                {steps.map((s, i) => (
                  <i key={s.title} data-on={i <= active ? "true" : "false"} />
                ))}
              </span>
            </div>
            <div className="hb-kh2-panes">
              {steps.map((s, i) => (
                <div key={s.title} className="hb-kh2-pane" data-active={active === i ? "true" : "false"} aria-hidden={active !== i}>
                  {s.screen(active === i)}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
