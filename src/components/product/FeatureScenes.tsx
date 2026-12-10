"use client";

import { Briefcase, Check, Compass, FileVideo, GitCompareArrows, History, Link2 } from "lucide-react";
import type { ReactNode } from "react";
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar";

const row = "flex w-full items-center gap-3 rounded-xl bg-white px-3.5 py-2.5 text-[14px] shadow-[0_0_0_1px_rgba(0,0,0,.05),0_2px_6px_rgba(0,0,0,.05)]";

const FACES = [
  { initials: "AM", bg: "#efecff" },
  { initials: "JR", bg: "#e5f5ee" },
  { initials: "KT", bg: "#fdeee6" },
  { initials: "SL", bg: "#e8f1fb" },
];

/** A few teammates as a shadcn Avatar Group, with a count for the rest: people, not a person icon. */
export function Faces({ count = 3, more, size = "default" }: { count?: number; more?: number; size?: "sm" | "default" | "lg" }) {
  return (
    <AvatarGroup className="*:data-[slot=avatar]:ring-white">
      {FACES.slice(0, count).map((f) => (
        <Avatar key={f.initials} size={size}>
          <AvatarFallback className="text-[12px] font-semibold text-[var(--accent-ink)]" style={{ background: f.bg }}>
            {f.initials}
          </AvatarFallback>
        </Avatar>
      ))}
      {more ? <AvatarGroupCount className="bg-white text-[12px] font-medium text-[var(--ink)] ring-white">+{more}</AvatarGroupCount> : null}
    </AvatarGroup>
  );
}

/** Two teams, each with its own people. */
export function Teams() {
  return (
    <span className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] font-medium text-[var(--ink)]">
      <span className="inline-flex items-center gap-2">
        <Faces count={3} more={4} />
        Video team
      </span>
      <span className="inline-flex items-center gap-2">
        <Faces count={2} />
        Social team
      </span>
    </span>
  );
}

const chip = "inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[13px] font-medium text-[var(--ink)] shadow-[0_0_0_1px_rgba(0,0,0,.05)]";

/** The agent's alert in a team chat, with the four chat apps it works in. */
export function ChatAlert({ logos }: { logos: { name: string; mark: ReactNode }[] }) {
  return (
    <div role="group" aria-label="The agent's alert in a team chat" className="flex w-full max-w-[460px] flex-col items-center gap-4">
      <span className="flex items-center gap-5">
        {logos.map((l) => (
          <span key={l.name} role="img" aria-label={l.name} title={l.name} className="flex size-9 items-center justify-center rounded-xl bg-white shadow-[0_0_0_1px_rgba(0,0,0,.05)] [&_svg]:size-5">
            {l.mark}
          </span>
        ))}
      </span>
      <div className={`${row} flex-wrap`}>
        <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)] text-[12px] font-bold text-white">t</span>
        <span className="min-w-0 flex-1 text-[var(--ink)]">A clip is ready for your review</span>
        <span className="flex gap-1.5">
          <span className={chip}>Approve</span>
          <span className={chip}>Send Back</span>
        </span>
      </div>
    </div>
  );
}

/** A client's own review link: their work, grouped, and approved by them. */
export function ClientPortal() {
  return (
    <div role="group" aria-label="A client portal" className="flex w-full max-w-[340px] flex-col gap-2.5">
      <div className={row}>
        <Briefcase className="size-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
        <span className="flex-1 text-[var(--ink)]">Client portal</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[12px] font-medium text-[var(--accent-ink)]">
          <Link2 className="size-3.5" aria-hidden="true" />
          One link
        </span>
      </div>
      <div className={row}>
        <Faces count={2} size="sm" />
        <span className="flex-1 text-[var(--ink)]">Their deliverables</span>
        <span className="inline-flex items-center gap-1 text-[13px] font-medium text-[#1f7a4d]">
          <Check className="size-3.5" aria-hidden="true" />
          Approved
        </span>
      </div>
    </div>
  );
}

/** A big upload going up in parts, and two versions of a clip side by side. */
export function FilesAndVersions() {
  return (
    <div role="group" aria-label="A big upload and two versions of a clip" className="flex w-full max-w-[340px] flex-col gap-2.5">
      <div className={`${row} flex-col items-stretch gap-2`}>
        <span className="flex items-center gap-2.5">
          <FileVideo className="size-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
          <span className="flex-1 text-[var(--ink)]">Recording over 5 GB</span>
          <span className="text-[13px] text-[var(--soft)]">In parts</span>
        </span>
        <span className="grid grid-cols-8 gap-1" aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className={`h-1.5 rounded-full ${i < 5 ? "bg-[var(--accent)]" : "bg-[var(--panel-2)]"}`} />
          ))}
        </span>
      </div>
      <div className={row}>
        <span className="inline-flex items-center gap-1.5 text-[var(--ink)]">
          <History className="size-4 text-[var(--accent)]" aria-hidden="true" />
          Version 1
        </span>
        <GitCompareArrows className="mx-auto size-4 text-[var(--soft)]" aria-hidden="true" />
        <span className="inline-flex items-center gap-1.5 text-[var(--ink)]">
          <FileVideo className="size-4 text-[var(--accent)]" aria-hidden="true" />
          Version 2
        </span>
      </div>
    </div>
  );
}

/** The first-visit tour on a page: a short card pointing at what the page is for. */
export function TourCard() {
  return (
    <div role="group" aria-label="A guided tour card" className="w-full max-w-[400px] rounded-xl bg-white p-4 shadow-[0_0_0_1px_rgba(0,0,0,.05),0_8px_24px_rgba(0,0,0,.08)]">
      <span className="flex items-center justify-between text-[12px] font-medium text-[var(--soft)]">
        <span className="inline-flex items-center gap-1.5">
          <Compass className="size-3.5 text-[var(--accent)]" aria-hidden="true" />
          Library
        </span>
        <span>1 of 4</span>
      </span>
      <span className="mt-2 block text-[15px] leading-snug text-[var(--ink)]">Everything you upload, and everything your automations make, lands here.</span>
      <span className="mt-3 flex items-center justify-between">
        <span className="flex gap-1" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={`size-1.5 rounded-full ${i === 0 ? "bg-[var(--accent)]" : "bg-[var(--panel-2)]"}`} />
          ))}
        </span>
        <span className="rounded-full bg-[var(--ink)] px-3 py-1 text-[12px] font-medium text-white">Next</span>
      </span>
    </div>
  );
}
