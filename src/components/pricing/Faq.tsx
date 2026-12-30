import Link from "next/link";
import { CONTACT_EMAIL, CONTACT_HREF } from "@/lib/contact";
import { PRICING_FAQ } from "@/lib/pricing";
import { FaqList } from "@/components/sections/Faq";

function Head() {
  return (
    <div className="pr-head">
      <h2 className="pr-h2" id="pfaq-title">
        Questions about buying
      </h2>
      <p className="pr-sub">
        Anything else, email <a href={CONTACT_HREF}>{CONTACT_EMAIL}</a>. More answers on the <Link href="/#faq">home page</Link>.
      </p>
    </div>
  );
}

/** Questions about buying: the site’s question list (shadcn Accordion), as on the home page. */
export function FaqAccordion() {
  return (
    <section data-clip="FAQ" className="pr-sec pr-faq" aria-labelledby="pfaq-title">
      <div className="wrap pr-faq-in">
        <Head />
        <FaqList items={PRICING_FAQ} />
      </div>
    </section>
  );
}
