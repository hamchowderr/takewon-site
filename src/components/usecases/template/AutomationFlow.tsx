"use client";

import {
  AudioLines,
  Captions,
  Check,
  CircleCheckBig,
  Download,
  FileAudio,
  Film,
  FolderOpen,
  GalleryHorizontalEnd,
  GalleryThumbnails,
  ImagePlay,
  Layers,
  ListOrdered,
  type LucideIcon,
  Mic,
  Music2,
  ScanFace,
  ScissorsLineDashed,
  SquareScissors,
  Star,
  Upload,
  UserCheck,
  Volume2,
  Webhook,
  Workflow,
} from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** Each step's icon and colour, the same ones the app's canvas draws it with. */
const STEP_LOOK: Record<string, { icon: LucideIcon; tint: string }> = {
  "Add your intro and outro": { icon: Film, tint: "text-amber-600" },
  "Add background music": { icon: Music2, tint: "text-amber-600" },
  "Even out loudness for platforms": { icon: Volume2, tint: "text-sky-600" },
  "Convert to MP3": { icon: FileAudio, tint: "text-teal-600" },
  "Clean up a voice recording": { icon: Mic, tint: "text-sky-600" },
  Transcribe: { icon: AudioLines, tint: "text-teal-600" },
  "Clips for a platform": { icon: SquareScissors, tint: "text-violet-600" },
  "Follow the speaker": { icon: ScanFace, tint: "text-violet-600" },
  "Caption video": { icon: Captions, tint: "text-violet-600" },
  "Length Cuts": { icon: ScissorsLineDashed, tint: "text-violet-600" },
  "Audio with cover art": { icon: ImagePlay, tint: "text-pink-600" },
  "Make A Carousel": { icon: GalleryHorizontalEnd, tint: "text-pink-600" },
  "Make Thumbnails": { icon: GalleryThumbnails, tint: "text-pink-600" },
  "Chapters and show notes": { icon: ListOrdered, tint: "text-orange-600" },
  "Best Moments": { icon: Star, tint: "text-orange-600" },
  "Video thumbnail": { icon: GalleryThumbnails, tint: "text-violet-600" },
  "Clean Up Pauses And Retakes": { icon: ScissorsLineDashed, tint: "text-violet-600" },
  "Download media": { icon: Download, tint: "text-teal-600" },
  "Song Teasers": { icon: Layers, tint: "text-amber-600" },
  "Make A Spotify Canvas": { icon: Layers, tint: "text-amber-600" },
  "Fit with a blurred background": { icon: Layers, tint: "text-amber-600" },
  Approval: { icon: UserCheck, tint: "text-amber-600" },
  // Names the agent gave the same steps when it built an automation from a request.
  "Take out long pauses": { icon: ScissorsLineDashed, tint: "text-violet-600" },
  "Vertical clips (up to 3 min)": { icon: SquareScissors, tint: "text-violet-600" },
  "Follow me": { icon: ScanFace, tint: "text-violet-600" },
  "Caption in our brand": { icon: Captions, tint: "text-violet-600" },
};

/** What starts it, drawn the way the app draws that trigger. */
function triggerIcon(when: string): LucideIcon {
  if (when.startsWith("Another automation finishes")) return CircleCheckBig;
  if (/ makes /.test(when)) return Workflow;
  if (when.startsWith("Another tool sends")) return Webhook;
  return Upload;
}

const TICK = 850;
const HOLD = 4;

type Node = { key: string; icon: LucideIcon; tint: string; top?: string; label: string; trigger?: boolean };

/**
 * A ready-made as it runs: its trigger, each step and the Library at the end, in the app's own
 * tiles and icons. A run moves down it a step at a time and starts over, so it reads as an
 * automation working, not a list. With reduced motion it shows finished, and stays still.
 */
export function AutomationFlow({ when, steps }: { when: string; steps: string[] }) {
  const reduce = useReducedMotion();
  const nodes: Node[] = [
    { key: "when", icon: triggerIcon(when), tint: "text-rose-600", top: "Starts when", label: when, trigger: true },
    ...steps.map((s) => ({ key: s, icon: STEP_LOOK[s]?.icon ?? SquareScissors, tint: STEP_LOOK[s]?.tint ?? "text-violet-600", label: s })),
    { key: "library", icon: FolderOpen, tint: "text-blue-600", top: "Then", label: "Files land in your Library" },
  ];
  const last = nodes.length - 1;
  const [at, setAt] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setAt((n) => (n >= last + HOLD ? 0 : n + 1)), TICK);
    return () => window.clearInterval(id);
  }, [reduce, last]);
  const step = reduce ? last + 1 : at;

  return (
    <ol
      aria-label="How it runs"
      className="flex flex-col gap-4 rounded-xl bg-[var(--panel)] bg-[radial-gradient(rgb(11_11_18/.09)_1px,transparent_1px)] bg-size-[14px_14px] px-4 py-4 sm:px-5"
    >
      {nodes.map((n, i) => {
        const done = step > i;
        const running = step === i;
        const Icon = n.icon;
        return (
          <li key={n.key} className="relative flex items-center gap-3.5" data-state={done ? "done" : running ? "running" : "waiting"}>
            {i > 0 ? (
              <span aria-hidden="true" className="absolute bottom-full left-[21px] h-4 w-0.5 -translate-x-1/2 overflow-hidden rounded-full bg-[rgb(11_11_18/.14)]">
                <span
                  className={cn(
                    "absolute inset-0 origin-top bg-[var(--accent)] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none",
                    step >= i ? "scale-y-100" : "scale-y-0",
                  )}
                />
              </span>
            ) : null}
            <span
              className={cn(
                "relative grid size-[42px] shrink-0 place-items-center bg-white shadow-[0_1px_2px_rgb(0_0_0/.06),0_6px_16px_-6px_rgb(0_0_0/.16)] transition-[box-shadow,scale] duration-300 motion-reduce:transition-none",
                n.trigger ? "rounded-l-[21px] rounded-r-xl" : "rounded-xl",
                running && "scale-105 shadow-[0_0_0_2px_var(--accent),0_8px_20px_-8px_rgb(91_61_245/.5)]",
              )}
            >
              <Icon aria-hidden="true" strokeWidth={1.7} className={cn("size-[21px]", n.tint)} />
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -right-1.5 -bottom-1.5 grid size-4 place-items-center rounded-full bg-emerald-600 text-white ring-2 ring-white transition-[opacity,scale] duration-300 motion-reduce:transition-none",
                  done ? "scale-100 opacity-100" : "scale-50 opacity-0",
                )}
              >
                <Check className="size-2.5" strokeWidth={3} />
              </span>
            </span>
            <span className="min-w-0 py-2">
              {n.top ? <span className="block font-mono text-[11px] leading-tight text-[var(--mute)]">{n.top}</span> : null}
              <span className="block text-[14.5px] leading-snug text-[var(--ink)]">{n.label}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
