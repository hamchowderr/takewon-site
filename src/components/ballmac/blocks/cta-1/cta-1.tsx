// Ballmac UI: CTA 1 (MIT), https://ui.ballmac.com/blocks/cta-1
// Changed for takewon.com: the site's own buttons, tokens and fonts, and a slot above the heading.
import * as React from "react"
import Link from "next/link"

import { AnimatedGrid } from "@/components/ballmac/animated-grid"
import { cn } from "@/lib/utils"

type Cta1Props = Omit<React.ComponentProps<"section">, "title"> & {
  /** The heading. */
  title: string
  /** One sentence under the heading. */
  description?: string
  /** Shown above the heading, such as a picture. */
  lead?: React.ReactNode
  /** Main call to action. */
  primaryAction: { label: string; href: string }
  /** Secondary call to action. */
  secondaryAction?: { label: string; href: string }
  headingId?: string
}

function Cta1({ title, description, lead, primaryAction, secondaryAction, headingId, className, ...props }: Cta1Props) {
  return (
    <section data-slot="cta-1" className={cn("wrap", className)} {...props}>
      <div className="relative isolate overflow-hidden rounded-[28px] border border-[var(--line)] bg-white px-6 py-16 text-center sm:px-12 md:py-24">
        <AnimatedGrid className="-z-10 [--grid-light:color-mix(in_oklch,var(--accent)_16%,transparent)] [--grid-line:color-mix(in_oklch,var(--ink)_7%,transparent)] [mask-image:radial-gradient(ellipse_60%_70%_at_50%_50%,#000_20%,transparent_75%)]" />
        {lead}
        <h2 id={headingId} className="mx-auto max-w-[20ch] font-display text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-balance">
          {title}
        </h2>
        {description ? <p className="mx-auto mt-4 max-w-[52ch] text-[17px] leading-relaxed text-pretty text-[var(--soft)]">{description}</p> : null}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link className="btn dark" href={primaryAction.href}>
            {primaryAction.label}
          </Link>
          {secondaryAction ? (
            <Link className="btn" href={secondaryAction.href}>
              {secondaryAction.label}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  )
}

export { Cta1, type Cta1Props }
