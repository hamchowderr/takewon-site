import Link from "next/link";
import type { ElementType, ReactNode } from "react";
import { LayoutGrid, MessagesSquare, Monitor, Route, Ticket } from "lucide-react";
import { BENTO_CARD, Shot } from "@/components/product/FeatureBento";
import { BentoCard, BentoGrid } from "@/components/ui/bento-grid";
import { cn } from "@/lib/utils";
import { MENU } from "@/components/menu";

/** The Product group of the header menu: each item has its own page. */
export const PRODUCT_ITEMS = MENU.find((g) => g.label === "Product")!.items;

function item(href: string) {
  return PRODUCT_ITEMS.find((i) => i.href === href)!;
}

/** The top of a product page: where it sits in the menu, its headline, one line, and the two next steps. */
export function ProductHero({ href, title, lede, second = { label: "See Pricing", href: "/pricing" } }: { href: string; title: ReactNode; lede: ReactNode; second?: { label: string; href: string } }) {
  const it = item(href);
  return (
    <section data-clip="Intro" className="uc-hero" aria-labelledby="pp-title">
      <div className="wrap">
        <p className="uc-eyebrow">
          <span className="uc-eyebrow-icon" aria-hidden="true" inert>
            {it.icon}
          </span>
          Product
          <span aria-hidden="true">/</span>
          {it.label}
        </p>
        <h1 id="pp-title">{title}</h1>
        <p className="uc-lede">{lede}</p>
        <div className="uc-ctas">
          <Link className="btn dark" href="#early">
            Join the Beta
          </Link>
          <Link className="btn" href={second.href}>
            {second.label}
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Cards for the other product pages, at the foot of each one. */
/** Each product page's own icon and a real screen of the app for its card in "More about takewon". */
const MORE: Record<string, { Icon: ElementType; shot: string; h: number; alt: string; shift?: number; x?: number }> = {
  "/features": { Icon: LayoutGrid, shot: "new-automation", h: 1203, shift: 150, alt: "Ready-made automations sorted into clips and shapes, hooks, captions, audio and delivery." },
  "/how-it-works": { Icon: Route, shot: "runs", h: 644, alt: "The Runs page: every run, newest first, with its file and how long it took." },
  "/ai-apps": { Icon: MessagesSquare, shot: "agent", h: 1203, alt: "The Agent page: the team's instructions for the agent, with a place to try it." },
  "/install": { Icon: Monitor, shot: "integrations", h: 779, x: 170, alt: "The Integrations page: Slack, Discord and Telegram connected." },
  "/beta": { Icon: Ticket, shot: "get-help", h: 1003, alt: "The Get Help page: ask a question or report a problem." },
};

/**
 * The other product pages, as Magic UI bento cards: a real screen of the app, the page's name,
 * one line, and a link to it.
 */
export function ProductMore({ href }: { href: string }) {
  return (
    <section data-clip="More" aria-labelledby="pp-more-title" className="py-[clamp(40px,6vw,80px)]">
      <div className="wrap">
        <h2 id="pp-more-title" className="text-[clamp(1.6rem,2.8vw,2.2rem)] leading-[1.1] tracking-[-0.03em]">
          More about takewon
        </h2>
        <BentoGrid className="pp-more-grid mt-8 auto-rows-[24rem] max-lg:auto-rows-auto lg:grid-cols-4">
          {PRODUCT_ITEMS.filter((i) => i.href !== href).map((o) => {
            const m = MORE[o.href]!;
            return (
              <BentoCard
                key={o.href}
                name={o.label}
                description={o.line}
                href={o.href}
                cta={`Open ${o.label}`}
                Icon={m.Icon}
                background={<Shot src={`/docs/${m.shot}.webp`} alt={m.alt} width={1600} height={m.h} shift={m.shift} x={m.x} />}
                className={cn(BENTO_CARD, "lg:col-span-1")}
              />
            );
          })}
        </BentoGrid>
      </div>
    </section>
  );
}

/** Metadata for a product page. */
export function productMetadata(title: string, description: string, path: string) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website" as const, siteName: "takewon", title: `takewon: ${title}`, description, url: path },
    twitter: { card: "summary_large_image" as const, title: `takewon: ${title}`, description },
  };
}
