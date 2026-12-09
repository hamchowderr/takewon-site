import Link from "next/link";
import { Check, Download, Users } from "lucide-react";

const EDITIONS = [
  {
    name: "Community",
    price: "Free",
    line: "For one person per team.",
    points: ["Every editing step", "Automations", "Webhooks", "The agent"],
    cta: { label: "Download Free", href: "#download" },
    Icon: Download,
  },
  {
    name: "Business",
    price: "Contact us",
    line: "Everything in Community, for a team.",
    points: ["Team members", "More than one team", "Approvals", "Client review"],
    cta: { label: "Compare Editions", href: "/pricing" },
    Icon: Users,
  },
];

/** The two editions side by side, each with what it adds and one next step. */
export function Editions() {
  return (
    <div className="mt-8 grid gap-4 md:grid-cols-2">
      {EDITIONS.map((e) => (
        <article key={e.name} aria-labelledby={`ed-${e.name}`} className="flex flex-col rounded-2xl bg-white p-6 shadow-[0_0_0_1px_rgba(0,0,0,.04),0_12px_24px_rgba(0,0,0,.04)] sm:p-8">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-ink)]">
              <e.Icon className="size-5" aria-hidden="true" />
            </span>
            <h3 id={`ed-${e.name}`} className="font-display text-[1.35rem] text-[var(--ink)]">
              {e.name}
            </h3>
            <span className="ml-auto rounded-full bg-[var(--panel)] px-3 py-1 text-[13px] font-medium text-[var(--ink)]">{e.price}</span>
          </div>
          <p className="mt-3 text-[15px] text-[var(--soft)]">{e.line}</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {e.points.map((p) => (
              <li key={p} className="flex items-center gap-2.5 text-[15px] text-[var(--ink)]">
                <Check className="size-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
          <Link className={`btn ${e.name === "Community" ? "primary" : "dark"} mt-7 self-start`} href={e.cta.href}>
            {e.cta.label}
          </Link>
        </article>
      ))}
    </div>
  );
}
