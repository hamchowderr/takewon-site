"use client";

import { useEffect, useRef } from "react";

/**
 * One talk, shown as Chowderr gave it, in a frame that fills the screen under the site header. The file in
 * public/talks is not rewritten; the only edits are text fixes Chowderr approves (2027-01-01: speaker
 * title, company sentence and link order, checked by src/app/talk-speaker.test.ts).
 * A #section in the page address opens the talk there.
 * Links inside the talk that leave it open in the whole window, because many sites refuse to load
 * inside a frame. That happens at click time; the talk's file is not changed for it.
 */
export function TalkFrame({ id, title }: { id: string; title: string }) {
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (window.location.hash && frame.current) frame.current.src = `/talks/${id}.html${window.location.hash}`;
  }, [id]);

  function wireLinks() {
    const doc = frame.current?.contentDocument;
    if (!doc) return;
    doc.addEventListener("click", (e) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.getAttribute("href")?.startsWith("#")) return;
      e.preventDefault();
      window.location.assign(a.href);
    });
  }

  return <iframe ref={frame} className="talk-frame" src={`/talks/${id}.html`} title={title} onLoad={wireLinks} />;
}
