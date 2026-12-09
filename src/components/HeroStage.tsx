"use client";

import { useEffect, useRef, useState } from "react";
import { PhoneStepper } from "@/components/PhoneStepper";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TAB, TAB_LIST, TAB_PANEL, TAB_ROOT } from "@/lib/tab-row";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** Real screen recordings of the dashboard, sped up and silent. Team names and files in them are demo data. */
export const STAGE = [
  {
    id: "run",
    tab: "It Runs by Itself",
    video: "/media/live-run.mp4",
    poster: "/media/live-run.jpg",
    caption: "A new upload starts the run. Each step lights up as it finishes, with nobody at the desk.",
  },
  {
    id: "review",
    tab: "Review",
    video: "/media/review.mp4",
    poster: "/media/review.jpg",
    caption: "An approval step pauses the run until the right person on the team says yes.",
  },
  {
    id: "recently-made",
    tab: "Recently Made",
    video: "/media/recently-made.mp4",
    poster: "/media/recently-made.jpg",
    caption: "Every clip lands in your own storage, grouped by the run that made it.",
  },
  {
    id: "agent",
    tab: "Or Build Your Own",
    video: "/media/agent-builds.mp4",
    poster: "/media/agent-builds.jpg",
    caption: "Need something the ready-made ones don’t cover? Describe it once and the agent builds it from the same plain editing steps.",
  },
] as const;

export function HeroStage() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const video = useRef<HTMLVideoElement>(null);
  const cap = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    // Read the setting directly as well: during hydration the hook still reports the server value.
    if (reduce || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      return;
    }
    // Autoplay can be refused (low-power mode); the poster stays up and the tabs still work.
    v.play()?.catch(() => {});
  }, [active, reduce]);

  // The caption under the recording lights up word by word as it plays, like the captions the
  // product burns into clips. All lit for people who turn motion off.
  useEffect(() => {
    const v = video.current;
    const p = cap.current;
    if (!v || !p) return;
    const words = Array.from(p.querySelectorAll<HTMLElement>(".cw"));
    const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const n = words.length;
      // a steady reading pace, finished well before the recording ends
      const per = v.duration ? Math.min(0.34, (v.duration * 0.8) / n) : 0.34;
      const lit = still ? n : v.currentTime > 0 ? Math.min(n, Math.floor(v.currentTime / per) + 1) : 0;
      words.forEach((w, i) => {
        w.classList.toggle("on", i < lit);
        w.classList.toggle("now", !still && lit < n && i === lit - 1);
      });
      if (!v.paused && !v.ended) raf = requestAnimationFrame(paint);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    paint();
    for (const ev of ["play", "timeupdate", "seeked", "loadedmetadata"]) v.addEventListener(ev, kick);
    return () => {
      cancelAnimationFrame(raf);
      for (const ev of ["play", "timeupdate", "seeked", "loadedmetadata"]) v.removeEventListener(ev, kick);
    };
  }, [active]);

  const item = STAGE[active];

  return (
    <div className="stage" id="see-it">
      <Tabs className={TAB_ROOT} value={item.id} onValueChange={(v) => setActive(STAGE.findIndex((s) => s.id === v))}>
        <TabsList className={cn("stage-tabs", TAB_LIST)} aria-label="See takewon">
          {STAGE.map((s) => (
            <TabsTrigger key={s.id} value={s.id} id={`tab-${s.id}`} aria-controls="stage-panel" className={TAB}>
              {s.tab}
            </TabsTrigger>
          ))}
        </TabsList>
        <PhoneStepper label="See takewon" controls="stage-panel" active={active} onChange={setActive} items={STAGE.map((s) => ({ id: s.id, label: s.tab }))} />
        <TabsContent value={item.id} className={cn("stage-panel", TAB_PANEL)} id="stage-panel" aria-labelledby={`tab-${item.id}`}>
        <div className="stage-screen">
          <video
            key={item.id}
            ref={video}
            src={item.video}
            poster={item.poster}
            muted
            playsInline
            controls={reduce}
            preload="metadata"
            aria-label={`Screen recording: ${item.caption}`}
            onEnded={() => setActive((a) => (a + 1) % STAGE.length)}
          />
        </div>
        <p className="stage-cap" ref={cap} key={item.id}>
          {item.caption.split(" ").map((w, i) => (
            <span key={i}>
              {i > 0 && " "}
              <span className="cw">{w}</span>
            </span>
          ))}
        </p>
        </TabsContent>
      </Tabs>
    </div>
  );
}
