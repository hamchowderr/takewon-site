"use client";

import { ArrowRight } from "lucide-react";
import { useInView } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { slug } from "@/lib/slug";

export type FeatureTab = {
  name: string;
  description: string;
  href: string;
  cta: string;
  icon?: ReactNode;
  /** A screen recording in media-source/media/features (served from media.takewon.com), by name, or a still of the app's own screen. */
  media:
    | { video: string; label: string }
    | { image: string; alt: string; width: number; height: number };
};

/** How long a still stays before the next feature, while the part plays by itself. */
const STILL_MS = 6000;

/** One feature's recording: plays once while it is the chosen one and on screen, then says it ended. */
function Recording({
  name,
  label,
  playing,
  onEnded,
}: {
  name: string;
  label: string;
  playing: boolean;
  onEnded: () => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (playing) void v.play()?.catch(() => {});
    else v.pause();
  }, [playing]);
  // how far the recording has played, as a thin line under it, so the visitor sees it moves on by itself
  const track = () => {
    const v = ref.current;
    if (v && bar.current && v.duration)
      bar.current.style.transform = `scaleX(${v.currentTime / v.duration})`;
  };
  return (
    <>
      <video
        ref={ref}
        src={`/media/features/${name}.mp4`}
        poster={`/media/features/${name}.jpg`}
        aria-label={label}
        muted
        playsInline
        preload="metadata"
        width={1600}
        height={1000}
        onEnded={onEnded}
        onTimeUpdate={track}
        className="block aspect-[16/10] h-auto w-full"
      />
      <span aria-hidden="true" className="block h-0.5 bg-[var(--line)]">
        <span
          ref={bar}
          className="block h-full origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-300 ease-linear"
        />
      </span>
    </>
  );
}

/**
 * One part of the Features page (Build, Run, Deliver) laid out like n8n's: a centred heading, the
 * features as a row of pills, and one large recording of the chosen feature with its words under it.
 * While on screen it plays by itself, moving to the next feature when a recording ends; a click picks
 * one. With reduced motion nothing plays and the first frames show.
 */
export function FeatureTabs({
  id,
  clip,
  title,
  lede,
  items,
  tone,
  numbered,
}: {
  id: string;
  clip: string;
  title: string;
  lede: string;
  items: FeatureTab[];
  tone?: string;
  /** Number the pills 1, 2, 3 instead of showing icons, for steps that follow one another. */
  numbered?: boolean;
}) {
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [at, setAt] = useState(0);
  const next = () => setAt((i) => (i + 1) % items.length);
  const current = items[at]!;
  const still = "image" in current.media;

  // a still has no end of its own, so it stays a few seconds before the next feature
  useEffect(() => {
    if (!still || !seen || reduce) return;
    const t = window.setTimeout(
      () => setAt((i) => (i + 1) % items.length),
      STILL_MS,
    );
    return () => window.clearTimeout(t);
  }, [still, seen, reduce, at, items.length]);

  return (
    <section
      data-clip={clip}
      id={id}
      aria-labelledby={`${id}-title`}
      data-feature-tabs
      className="py-[clamp(48px,7vw,96px)]"
      style={tone ? { background: tone } : undefined}
    >
      <div className="wrap">
        <h2
          id={`${id}-title`}
          className="mx-auto max-w-[22ch] text-center text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[1.1] tracking-[-0.03em] text-balance"
        >
          {title}
        </h2>
        <p className="mx-auto mt-3 max-w-[60ch] text-center text-[17px] leading-relaxed text-pretty text-[var(--soft)]">
          {lede}
        </p>
        <Tabs
          ref={box}
          value={slug(current.name)}
          onValueChange={(v) =>
            setAt(
              Math.max(
                0,
                items.findIndex((it) => slug(it.name) === v),
              ),
            )
          }
          className="mx-auto mt-10 w-full max-w-[1040px] gap-6"
        >
          <TabsList
            aria-label={title}
            className="mx-auto h-auto flex-wrap justify-center gap-2 bg-transparent p-0 group-data-[orientation=horizontal]/tabs:h-auto"
          >
            {items.map((it, n) => (
              <TabsTrigger
                key={it.name}
                value={slug(it.name)}
                className="h-auto flex-none cursor-pointer gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold max-sm:px-3 max-sm:py-1.5 max-sm:text-[13px] max-sm:[&_span]:hidden text-[var(--soft)] shadow-[0_0_0_1px_var(--line)] transition-colors hover:text-[var(--ink)] data-[state=active]:bg-[var(--ink)] data-[state=active]:text-white data-[state=active]:shadow-none [&_svg]:size-4"
              >
                {numbered ? (
                  <span
                    className="flex size-5 items-center justify-center rounded-full bg-current/15 text-[12px] font-semibold"
                    aria-hidden="true"
                  >
                    {n + 1}
                  </span>
                ) : (
                  <span className="flex" aria-hidden="true">
                    {it.icon}
                  </span>
                )}
                {it.name}
              </TabsTrigger>
            ))}
          </TabsList>
          {items.map((it, i) => (
            <TabsContent
              key={it.name}
              value={slug(it.name)}
              className="data-[state=inactive]:hidden"
              forceMount
            >
              <figure className="overflow-hidden rounded-2xl bg-white shadow-[0_0_0_1px_rgba(11,11,18,.06),0_1px_2px_rgba(11,11,18,.04),0_24px_60px_-24px_rgba(11,11,18,.18)]">
                {"video" in it.media ? (
                  <Recording
                    name={it.media.video}
                    label={it.media.label}
                    playing={i === at && seen && !reduce}
                    onEnded={next}
                  />
                ) : (
                  <Image
                    src={it.media.image}
                    alt={it.media.alt}
                    width={it.media.width}
                    height={it.media.height}
                    sizes="(max-width: 1080px) 100vw, 1040px"
                    className="block h-auto w-full"
                  />
                )}
              </figure>
              <div className="mt-5 flex flex-col items-center gap-2 text-center">
                <p className="max-w-[62ch] text-[16px] leading-relaxed text-pretty text-[var(--soft)]">
                  {it.description}
                </p>
                <Link
                  href={it.href}
                  className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[var(--accent-ink)] hover:underline"
                >
                  {it.cta}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
