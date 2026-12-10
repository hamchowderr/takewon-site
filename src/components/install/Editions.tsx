import Link from "next/link";
import { Check, Minus } from "lucide-react";

const EDITIONS = [
  { name: "Community", price: "Free", line: "For one person", cta: { label: "Download Free", short: "Download", href: "#download" }, dark: false },
  { name: "Business", price: "Contact us", line: "For a team", cta: { label: "Compare Editions", short: "Compare", href: "/pricing" }, dark: true },
] as const;

/** What each edition has: Community has the first five, Business has them all. */
const ROWS: { name: string; community: boolean }[] = [
  { name: "The desktop app", community: true },
  { name: "Every editing step", community: true },
  { name: "Automations", community: true },
  { name: "Webhooks", community: true },
  { name: "The agent", community: true },
  { name: "Team members", community: false },
  { name: "More than one team", community: false },
  { name: "Approvals", community: false },
  { name: "Client review", community: false },
  { name: "A written licence for client work", community: false },
  { name: "A 4-week group cohort with Chowderr", community: false },
];

function Has({ yes, edition }: { yes: boolean; edition: string }) {
  return yes ? (
    <Check className="mx-auto size-[18px] text-[var(--accent)]" role="img" aria-label={`In ${edition}`} />
  ) : (
    <Minus className="mx-auto size-[18px] text-[var(--line)]" role="img" aria-label={`Not in ${edition}`} />
  );
}

/** The two editions as one table: their names and next steps on top, what each has under them. */
export function Editions() {
  return (
    <div className="mx-auto mt-10 max-w-[760px] overflow-hidden rounded-2xl bg-white shadow-[0_0_0_1px_rgba(11,11,18,.06),0_1px_2px_rgba(11,11,18,.04),0_24px_60px_-24px_rgba(11,11,18,.18)]">
      <table className="w-full table-fixed border-collapse text-[15px] max-sm:text-[14px]">
        <caption className="sr-only">What each edition has</caption>
        <thead>
          <tr>
            <td className="w-[40%] p-0 max-sm:w-[34%]" />
            {EDITIONS.map((e) => (
              <th key={e.name} scope="col" id={`ed-${e.name}`} className="px-1.5 pt-6 pb-5 text-center align-top font-normal sm:px-5 sm:pt-7">
                <span className="block font-[family-name:var(--display)] text-[1.3rem] font-bold max-sm:text-[1.05rem] tracking-[-0.02em] text-[var(--ink)]">{e.name}</span>
                {/* price and who it's for on their own lines, so both buttons sit at the same height */}
                <span className="mt-1 block text-[14px] font-semibold text-[var(--ink)] max-sm:text-[13px]">{e.price}</span>
                <span className="block text-[14px] text-[var(--soft)] max-sm:text-[12.5px]">{e.line}</span>
                <Link className={`btn ${e.dark ? "dark" : "primary"} mt-4 max-sm:!min-h-0 max-sm:!px-3 max-sm:!py-2 max-sm:!text-[13px]`} href={e.cta.href} aria-label={e.cta.label}>
                  <span className="max-sm:hidden">{e.cta.label}</span>
                  <span className="sm:hidden">{e.cta.short}</span>
                </Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r.name} className="border-t border-[var(--line)]">
              <th scope="row" className="py-3.5 pr-2 pl-4 text-left font-medium text-[var(--ink)] sm:pr-3 sm:pl-7">
                {r.name}
              </th>
              <td className="py-3.5 text-center">
                <Has yes={r.community} edition="Community" />
              </td>
              <td className="py-3.5 text-center">
                <Has yes edition="Business" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
