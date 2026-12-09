"use client";

import { Briefcase, CalendarClock, Check, Clock, Compass, FileVideo, FolderInput, GitCompareArrows, History, Link2, MessageSquareText, Play, Undo2, Upload, Webhook } from "lucide-react";
import type { ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import { AnimatedList } from "@/components/ui/animated-list";
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar";
import { File, Folder, Tree } from "@/components/ui/file-tree";
import { ZoomMark } from "@/components/brand/AppLogos";

const row = "flex w-full items-center gap-3 rounded-xl bg-white px-3.5 py-2.5 text-[14px] shadow-[0_0_0_1px_rgba(0,0,0,.05),0_2px_6px_rgba(0,0,0,.05)]";

const STARTS: { icon: ReactNode; text: string }[] = [
  { icon: <Upload className="size-4" />, text: "A video was uploaded" },
  { icon: <ZoomMark />, text: "A Zoom meeting recording came in" },
  { icon: <FolderInput className="size-4" />, text: "A file landed in a watched folder" },
  { icon: <CalendarClock className="size-4" />, text: "Every Friday at 9:00" },
  { icon: <Webhook className="size-4" />, text: "Another tool called it" },
];

/** What starts a run, each new start dropping in at the top like the Runs page (Magic UI Animated List). */
export function RunStarts() {
  const still = useReducedMotion();
  const rows = STARTS.map((s) => (
    <div key={s.text} className={row}>
      <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent-ink)] [&_svg]:size-4">{s.icon}</span>
      <span className="min-w-0 flex-1 truncate text-[var(--ink)]">{s.text}</span>
      <span className="inline-flex items-center gap-1 text-[13px] font-medium text-[#1f7a4d]">
        <Play className="size-3.5 fill-current" aria-hidden="true" />
        Started
      </span>
    </div>
  ));
  // With motion turned off the starts are simply listed, newest first, like the finished animation.
  if (still) {
    return (
      <div className="flex w-full max-w-[440px] flex-col gap-2.5" aria-label="What starts a run" role="group">
        {rows.reverse()}
      </div>
    );
  }
  return (
    <AnimatedList delay={1400} className="w-full max-w-[440px] gap-2.5" aria-label="What starts a run" role="group">
      {rows}
    </AnimatedList>
  );
}

/** The folders every team starts with, opened at a platform folder (Magic UI File Tree). */
export function TeamFolders() {
  const file = (id: string, name: string) => (
    <File value={id} fileIcon={<FileVideo className="size-4 text-[var(--accent)]" />}>
      <span>{name}</span>
    </File>
  );
  return (
    <div className="w-full max-w-[380px] rounded-xl bg-white p-2 text-[14px] shadow-[0_0_0_1px_rgba(0,0,0,.05),0_2px_6px_rgba(0,0,0,.05)]">
      <Tree className="overflow-hidden" initialExpandedItems={["instagram", "reels", "youtube"]} initialSelectedId="clip-1" indicator={false} aria-label="Your team's folders">
        <Folder value="uploads" element="Uploads" />
        <Folder value="instagram" element="Instagram">
          <Folder value="reels" element="Reels">
            {file("clip-1", "interview-clip-1.mp4")}
            {file("clip-2", "interview-clip-2.mp4")}
          </Folder>
          <Folder value="stories" element="Stories" />
        </Folder>
        <Folder value="youtube" element="YouTube">
          <Folder value="shorts" element="Shorts" />
        </Folder>
        <Folder value="tiktok" element="TikTok" />
        <Folder value="finished" element="Finished" />
      </Tree>
    </div>
  );
}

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

/** What a reviewer sees on a clip waiting for a yes: who is asked, a pinned comment, approve or send back. */
export function Approval() {
  return (
    <div role="group" aria-label="A clip waiting for approval" className="flex w-full max-w-[440px] flex-col gap-3">
      <div className={row}>
        <Faces count={3} size="sm" />
        <span className="flex-1 text-[var(--ink)]">Waiting for a yes</span>
        <span className="inline-flex items-center gap-1 text-[13px] text-[var(--soft)]">
          <Clock className="size-3.5" aria-hidden="true" />
          Time limit
        </span>
      </div>
      <div className={row}>
        <MessageSquareText className="size-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
        <span className="flex-1 text-[var(--ink)]">Comment pinned at 0:42</span>
      </div>
      <span className="flex flex-wrap gap-2">
        <span className={chip}>
          <Check className="size-4 text-[var(--accent)]" aria-hidden="true" />
          Approve
        </span>
        <span className={chip}>
          <Undo2 className="size-4 text-[var(--accent)]" aria-hidden="true" />
          Send Back
        </span>
      </span>
    </div>
  );
}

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

/** The editing apps a finished run opens in. */
export function EditorLogos({ logos }: { logos: { name: string; mark: ReactNode }[] }) {
  return (
    <ul aria-label="Editors it exports to" className="grid w-full max-w-[360px] grid-cols-2 gap-2.5">
      {logos.map((l) => (
        <li key={l.name} className={`${row} [&_img]:size-6 [&_svg]:size-6`}>
          {l.mark}
          <span className="text-[var(--ink)]">{l.name}</span>
        </li>
      ))}
    </ul>
  );
}

/** Where meeting recordings come in from. */
export function MeetingApps({ logos }: { logos: { name: string; mark: ReactNode }[] }) {
  return (
    <div role="group" aria-label="Meeting apps" className="flex w-full max-w-[340px] flex-col gap-2.5">
      {logos.map((l) => (
        <div key={l.name} className={`${row} [&_svg]:size-5`}>
          <span role="img" aria-label={l.name} className="flex">{l.mark}</span>
          <span className="flex-1 text-[var(--ink)]">{l.name}</span>
          <span className="inline-flex items-center gap-1 text-[13px] font-medium text-[#1f7a4d]">
            <Check className="size-3.5" aria-hidden="true" />
            Connected
          </span>
        </div>
      ))}
    </div>
  );
}
