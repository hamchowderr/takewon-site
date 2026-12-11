// Adapted from Integration Hub Bento, https://uiloft.dev/components/integration-hub-bento
// Apps on the left feed the hub; the hub feeds the apps on the right. Links draw in once the
// section is in view, then a steady stream runs along every link from left to right. Pointing
// at an app lights its link and says what moves through it.
"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type HubApp = { name: string; text: string; mark: React.ReactNode };

const W = 100;
const H = 75;
const HUB = { x: 50, y: H / 2 };
const IN_X = 11;
const OUT_X = 89;

const STYLE = `
.uh-link { stroke: color-mix(in oklab, var(--accent) 22%, var(--line)); stroke-width: 1.25px; stroke-dasharray: 1; stroke-dashoffset: 1; fill: none; }
.uh[data-live] .uh-link { stroke-dashoffset: 0; }
.uh-flow { stroke: var(--accent); stroke-width: 2.5px; stroke-linecap: round; fill: none; stroke-dasharray: 12px 18px; opacity: 0; }
.uh[data-live] .uh-flow { opacity: .7; }
[data-on] > .uh-flow { opacity: 1; stroke-width: 3.5px; }
@media (prefers-reduced-motion: no-preference) {
  .uh-link { transition: stroke-dashoffset 900ms cubic-bezier(.33,1,.68,1) calc(var(--uh-n) * 50ms); }
  .uh-flow { transition: opacity 400ms ease-out 900ms, stroke-width 200ms ease-out; }
  .uh[data-live] .uh-flow { animation: uh-flow 900ms linear infinite; }
  .uh-app { transition: scale 260ms cubic-bezier(.34,1.56,.64,1), box-shadow 200ms ease-out; }
}
@keyframes uh-flow { to { stroke-dashoffset: -30px; } }
.uh-glass { background: linear-gradient(160deg, rgb(255 255 255 / .82), rgb(255 255 255 / .5)); -webkit-backdrop-filter: blur(14px) saturate(1.4); backdrop-filter: blur(14px) saturate(1.4); }
`;

function inPath(y: number) {
  const mid = (IN_X + HUB.x) / 2;
  return `M${IN_X},${y} C${mid},${y} ${mid},${HUB.y} ${HUB.x},${HUB.y}`;
}
function outPath(y: number) {
  const mid = (OUT_X + HUB.x) / 2;
  return `M${HUB.x},${HUB.y} C${mid},${HUB.y} ${mid},${y} ${OUT_X},${y}`;
}
/** Spreads n apps down the stage, in viewBox units. */
function spread(n: number) {
  const pad = H * 0.11;
  return Array.from({ length: n }, (_, i) =>
    n === 1 ? H / 2 : pad + ((H - 2 * pad) * i) / (n - 1),
  );
}

export function IntegrationHub({
  title,
  description,
  inputs,
  outputs,
  hub,
  idle = "Point at an app to see what moves through it",
  headingId,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  title: string;
  description?: string;
  inputs: HubApp[];
  outputs: HubApp[];
  hub: React.ReactNode;
  idle?: string;
  headingId?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [live, setLive] = React.useState(false);
  const [active, setActive] = React.useState<number | null>(null);

  const apps = React.useMemo(() => {
    const iy = spread(inputs.length);
    const oy = spread(outputs.length);
    return [
      ...inputs.map((a, i) => ({
        ...a,
        x: IN_X,
        y: iy[i]!,
        d: inPath(iy[i]!),
        side: "in" as const,
      })),
      ...outputs.map((a, i) => ({
        ...a,
        x: OUT_X,
        y: oy[i]!,
        d: outPath(oy[i]!),
        side: "out" as const,
      })),
    ];
  }, [inputs, outputs]);

  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e || e.intersectionRatio < 0.3) return;
        io.disconnect();
        setLive(true);
      },
      { threshold: [0, 0.3, 1] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const pick = setActive;
  const app = active === null ? null : apps[active];

  return (
    <div
      ref={ref}
      data-live={live || undefined}
      className={cn("uh @container w-full", className)}
      {...props}
    >
      <style href="uiloft-integration-hub" precedence="default">
        {STYLE}
      </style>
      <article className="flex flex-col gap-6">
        <div>
          <h2
            id={headingId}
            className="font-display text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[1.06] font-semibold tracking-[-0.035em] text-balance"
          >
            {title}
          </h2>
          {description ? (
            <p className="mt-2 max-w-[52ch] text-[16px] leading-relaxed text-pretty text-[var(--soft)]">
              {description}
            </p>
          ) : null}
        </div>
        <div
          className="relative mx-auto aspect-square w-full max-w-[1040px] @xl:aspect-[12/5]"
          onPointerLeave={(e) => {
            if (!e.currentTarget.contains(document.activeElement)) pick(null);
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) pick(null);
          }}
        >
          <svg
            aria-hidden="true"
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="none"
            className="absolute inset-0 size-full overflow-visible"
          >
            {apps.map((a, n) => (
              <g
                key={a.name}
                data-on={active === n || undefined}
                style={{ "--uh-n": n } as React.CSSProperties}
              >
                <path
                  className="uh-link"
                  d={a.d}
                  pathLength={1}
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  className="uh-flow"
                  d={a.d}
                  vectorEffect="non-scaling-stroke"
                />
              </g>
            ))}
          </svg>
          <div className="uh-glass absolute top-1/2 left-1/2 grid size-16 -translate-1/2 place-items-center rounded-[20px] shadow-[inset_0_0_0_2px_var(--accent),0_12px_32px_-14px_rgb(91_61_245/.45)] @md:size-20 [&_svg]:size-9 @md:[&_svg]:size-11">
            {hub}
          </div>
          {apps.map((a, n) => (
            <button
              key={a.name}
              type="button"
              aria-pressed={active === n}
              onPointerEnter={() => pick(n)}
              onFocus={() => pick(n)}
              onClick={() => pick(n)}
              className="uh-app uh-glass absolute grid size-10 -translate-1/2 cursor-pointer place-items-center rounded-xl shadow-[inset_0_0_0_1px_rgb(255_255_255/.85),0_8px_22px_-12px_rgb(11_11_18/.3)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:outline-hidden aria-pressed:scale-110 aria-pressed:shadow-[inset_0_0_0_1.5px_var(--accent)] @md:size-12 [&_svg]:size-5 @md:[&_svg]:size-6"
              style={{ left: `${a.x}%`, top: `${(a.y / H) * 100}%` }}
            >
              <span aria-hidden="true" className="grid place-items-center">
                {a.mark}
              </span>
              <span className="sr-only">
                {a.side === "in" ? "Comes in from" : "Made for"} {a.name}:{" "}
                {a.text}
              </span>
            </button>
          ))}
        </div>
        <p
          className="min-h-6 text-center text-[15px] text-[var(--mute)]"
          aria-live="polite"
        >
          {app ? (
            <>
              <span className="font-semibold text-[var(--ink)]">
                {app.name}
              </span>
              {" · "}
              {app.text}
            </>
          ) : (
            idle
          )}
        </p>
      </article>
    </div>
  );
}
