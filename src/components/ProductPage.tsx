import Link from "next/link";
import type { ReactNode } from "react";
import { MENU } from "@/components/menu";

/** The Product group of the header menu: each item has its own page. */
export const PRODUCT_ITEMS = MENU.find((g) => g.label === "Product")!.items;

function item(href: string) {
  return PRODUCT_ITEMS.find((i) => i.href === href)!;
}

/** The top of a product page: where it sits in the menu, its headline, one line, and the two next steps. */
export function ProductHero({
  href,
  title,
  lede,
  second = { label: "See Pricing", href: "/pricing" },
  ctas,
}: {
  href: string;
  title: ReactNode;
  lede: ReactNode;
  second?: { label: string; href: string };
  /** Replaces the two default buttons, for a page whose first step is something else. */
  ctas?: ReactNode;
}) {
  const it = item(href);
  return (
    <section data-clip="Intro" className="uc-hero" aria-labelledby="pp-title">
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="uc-crumbs">
          <span>Product</span>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{it.label}</span>
        </nav>
        <h1 id="pp-title">{title}</h1>
        <p className="uc-lede">{lede}</p>
        <div className="uc-ctas">
          {ctas ?? (
            <>
              <Link className="btn dark" href="#early">
                Join the Beta
              </Link>
              <Link className="btn" href={second.href}>
                {second.label}
              </Link>
            </>
          )}
        </div>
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
