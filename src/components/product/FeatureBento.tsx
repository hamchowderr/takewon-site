import Image from "next/image";
import type { ElementType, ReactNode } from "react";
import { BentoCard, BentoGrid } from "@/components/ui/bento-grid";
import { cn } from "@/lib/utils";

/** The site's look on a Magic UI bento card: its fonts and colours, nothing else changed. */
export const BENTO_CARD =
  "bg-white [&_h3]:font-display [&_h3]:text-[1.15rem] [&_h3]:tracking-[-0.01em] [&_h3]:text-[var(--ink)] [&_p]:text-[15px] [&_p]:leading-relaxed [&_p]:text-[var(--soft)] [&_svg.h-12]:text-[var(--accent)] [&_svg.h-12]:stroke-[1.5] [&_a]:text-[var(--accent-ink)]";

export type BentoItem = {
  name: string;
  description: string;
  href: string;
  cta: string;
  Icon: ElementType;
  /** How many of the three columns the card spans on a wide screen. */
  wide?: boolean;
  background: ReactNode;
};

/**
 * One part of the Features page (Build, Run, Deliver...) as a Magic UI bento grid: a heading,
 * one line under it, then cards that each show a real screen or a small working picture.
 */
export function FeatureBento({ id, clip, title, lede, items, tone }: { id: string; clip: string; title: string; lede: string; items: BentoItem[]; tone?: string }) {
  return (
    <section data-clip={clip} id={id} aria-labelledby={`${id}-title`} data-bento-part className="py-[clamp(40px,6vw,80px)]" style={tone ? { background: tone } : undefined}>
      <div className="wrap">
        <h2 id={`${id}-title`} className="max-w-[22ch] text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[1.1] tracking-[-0.03em] text-balance">
          {title}
        </h2>
        <p className="mt-3 max-w-[60ch] text-[17px] leading-relaxed text-pretty text-[var(--soft)]">{lede}</p>
        <BentoGrid className="mt-8 auto-rows-[26rem] max-lg:auto-rows-auto">
          {items.map(({ wide, ...it }) => (
            <BentoCard
              key={it.name}
              {...it}
              data-bento-card
              className={cn(BENTO_CARD, wide ? "lg:col-span-2" : "lg:col-span-1")}
            />
          ))}
        </BentoGrid>
      </div>
    </section>
  );
}

/** A real screenshot of the app, faded out at the bottom; the card's words sit below it, never on it. */
export function Shot({ src, alt, width, height, shift = 0, x = 0 }: { src: string; alt: string; width: number; height: number; shift?: number; x?: number }) {
  return (
    <div className="relative h-[210px] overflow-hidden [mask-image:linear-gradient(to_bottom,#000_70%,transparent)]">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(max-width: 1024px) 100vw, 800px"
        className="absolute h-auto w-[900px] max-w-none origin-top-left rounded-lg shadow-[0_0_0_1px_rgba(0,0,0,.06),0_8px_24px_rgba(0,0,0,.08)] transition-transform duration-300 group-hover:scale-[1.02]"
        style={{ top: 20 - shift, left: 20 - x }}
      />
    </div>
  );
}

/** A soft panel at the top of a card holding a small working picture (a list, a folder tree, logos). */
export function Stage({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("relative flex h-[210px] items-center justify-center overflow-hidden px-5 pt-5 [mask-image:linear-gradient(to_bottom,#000_75%,transparent)]", className)}>{children}</div>;
}
