import { AudioLines, Clapperboard, FileAudio, GalleryHorizontal, Image as ImageIcon, Mic, ScanFace, Timer } from "lucide-react";
import type { ElementType } from "react";
import { BENTO_CARD } from "@/components/product/FeatureBento";
import { BentoCard, BentoGrid } from "@/components/ui/bento-grid";
import { cn } from "@/lib/utils";
import { READY_MADES } from "./podcast-data";

/** Each ready-made's icon, its docs page, and how wide its card is (2 of 3 columns, or 1). */
const CARD: Record<string, { Icon: ElementType; href: string; cta: string; wide?: boolean }> = {
  "Podcast Package": { Icon: Mic, href: "/docs/brand-kits", cta: "Set Your Intro, Outro and Music", wide: true },
  "Podcast Master And Transcript": { Icon: AudioLines, href: "/docs/automations", cta: "How Automations Work" },
  "Teasers In Three Lengths": { Icon: Timer, href: "/docs/captions", cta: "Pick a Caption Look" },
  "Clips That Follow The Speaker": { Icon: ScanFace, href: "/docs/steps-and-jobs", cta: "See the Steps", wide: true },
  "Episode To Audio And Transcript": { Icon: FileAudio, href: "/docs/library", cta: "Search What Was Said" },
  "Episode Video For YouTube": { Icon: Clapperboard, href: "/docs/triggers", cta: "How Follow-Ons Start", wide: true },
  "Carousel From A Video": { Icon: GalleryHorizontal, href: "/docs/brand-kits", cta: "Set Your Brand", wide: true },
  "Branded Thumbnails For Finished Videos": { Icon: ImageIcon, href: "/docs/brand-kits", cta: "Set Your Brand" },
};

/** The order on the page, so the wide cards alternate sides: 2+1, 1+2, 1+2, 2+1. */
const ORDER = [
  "Podcast Package",
  "Podcast Master And Transcript",
  "Teasers In Three Lengths",
  "Clips That Follow The Speaker",
  "Episode To Audio And Transcript",
  "Episode Video For YouTube",
  "Carousel From A Video",
  "Branded Thumbnails For Finished Videos",
];

/** The steps inside a ready-made, in order, as the canvas in the app names them. */
function Steps({ steps }: { steps: string[] }) {
  return (
    <ol className="relative flex h-[140px] flex-col justify-start gap-2 px-6 pt-5" aria-label="Its steps">
      {steps.map((s, i) => (
        <li key={s} className="relative flex items-center gap-3 text-[14px] text-[var(--ink)]">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-[var(--panel)] font-mono text-[12px] tabular-nums text-[var(--soft)]" aria-hidden="true">
            {i + 1}
          </span>
          {s}
        </li>
      ))}
    </ol>
  );
}

/** Section 8: the ready-mades a podcast team starts from, as a Magic UI bento grid. */
export function ReadyMades() {
  const byName = new Map(READY_MADES.map((r) => [r.name, r]));
  return (
    <section data-clip="Ready-mades" id="ready-mades" aria-labelledby="ready-mades-title" className="py-[clamp(48px,7vw,96px)]">
      <div className="wrap">
        <h2 id="ready-mades-title" className="max-w-[22ch] text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[1.1] tracking-[-0.03em] text-balance">
          Ready-mades for podcast teams
        </h2>
        <p className="mt-3 max-w-[60ch] text-[17px] leading-relaxed text-pretty text-[var(--soft)]">
          Add one and it runs on every new episode. Each is plain steps you can open and change.
        </p>
        <BentoGrid className="mt-8 auto-rows-[19rem] max-lg:auto-rows-auto">
          {ORDER.map((name) => {
            const r = byName.get(name)!;
            const c = CARD[name]!;
            return (
              <BentoCard
                key={name}
                name={name}
                description={r.body}
                href={c.href}
                cta={c.cta}
                Icon={c.Icon}
                background={<Steps steps={r.steps} />}
                data-bento-card
                className={cn(BENTO_CARD, c.wide ? "lg:col-span-2" : "lg:col-span-1")}
              />
            );
          })}
        </BentoGrid>
      </div>
    </section>
  );
}
