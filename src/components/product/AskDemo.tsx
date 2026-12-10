"use client";

import type { ToolUIPart } from "ai";
import { CornerLeftUp, Pause, Play, RotateCcw } from "lucide-react";
import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { siClaude } from "simple-icons";
import { Confirmation, ConfirmationAccepted, ConfirmationAction, ConfirmationActions, ConfirmationRejected, ConfirmationRequest, ConfirmationTitle } from "@/components/ai-elements/confirmation";
import { Conversation, ConversationContent } from "@/components/ai-elements/conversation";
import { Message, MessageContent } from "@/components/ai-elements/message";
import { Tool, ToolContent, ToolHeader, ToolInput, ToolOutput } from "@/components/ai-elements/tool";
import { BrandIcon } from "@/components/brand/Logo";

const ASK = "Run my captions automation on my latest upload.";
const ASK2 = "Is anything else waiting for my review?";
const ASK3 = "Approve the first two. Send the third back: the captions cover his face.";
const CLIPS = [
  { name: "Crew interview clip 1.mp4", src: "/media/split/tiktok" },
  { name: "Crew interview clip 2.mp4", src: "/media/split/youtube" },
  { name: "Crew interview clip 3.mp4", src: "/media/split/facebook" },
];

/** One clip the run made: the real video, played and paused by clicking it. */
function ClipVideo({ name, src, onPlaying }: { name: string; src: string; onPlaying: (on: boolean) => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      void v.play()?.catch(() => {});
    } else v.pause();
  };
  return (
    <li>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={`${playing ? "Pause" : "Play"} ${name}`}
        className="group flex w-full cursor-pointer flex-col gap-1.5 rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
      >
        <video
          ref={ref}
          src={`${src}.mp4`}
          poster={`${src}.jpg`}
          muted
          loop
          playsInline
          preload="metadata"
          data-clip
          onPlay={() => {
            setPlaying(true);
            onPlaying(true);
          }}
          onPause={() => {
            setPlaying(false);
            onPlaying(false);
          }}
          className="aspect-[9/16] w-full rounded-lg object-cover shadow-sm transition-transform duration-200 group-hover:-translate-y-0.5"
        />
        <span className="flex items-start gap-1 text-[12px] leading-tight text-[var(--accent-ink)]">
          {playing ? <Pause aria-hidden className="mt-px size-3 shrink-0" /> : <Play aria-hidden className="mt-px size-3 shrink-0" />}
          {name}
        </span>
      </button>
    </li>
  );
}

/**
 * Where the chat is. 1: the first answer waits for a yes. 2: the run is going. 3: its clips are back.
 * 4 and 5: the second question and its answer. 6: the third question, waiting for a yes. 7: decided.
 */
type Turn = 1 | 2 | 3 | 4 | 5 | 6 | 7;
/** How long each turn stays before the next, while the chat plays by itself. */
const WAIT: Record<Turn, number> = { 1: 4200, 2: 1800, 3: 3200, 4: 1400, 5: 3400, 6: 4200, 7: 0 };

/** The visitor's words, typed out the way a person types them. */
function Typed({ text, still }: { text: string; still: boolean }) {
  const [n, setN] = useState(still ? text.length : 0);
  useEffect(() => {
    if (still) return;
    const id = window.setInterval(() => setN((x) => Math.min(text.length, x + 2)), 28);
    return () => window.clearInterval(id);
  }, [text, still]);
  return <>{text.slice(0, n)}</>;
}

function You({ children }: { children: ReactNode }) {
  return (
    <Message from="user">
      <MessageContent className="text-[15px]">{children}</MessageContent>
    </Message>
  );
}

/**
 * A chat in Claude, built from Vercel AI Elements as shipped: three asks, the tools takewon offers,
 * the confirmations the app shows before anything starts, and the answers. It plays by itself while
 * on screen, and the visitor can answer each confirmation first. Nothing is processed: it only shows
 * how a chat goes. With reduced motion the whole chat shows at once.
 */
export function AskDemo() {
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { amount: 0.5 });
  const still = Boolean(useReducedMotion());
  const [played, setTurn] = useState<Turn>(1);
  const [said1, setFirst] = useState<boolean>();
  const [said3, setThird] = useState<boolean>();
  // a clip the visitor clicked holds the chat where it is until they pause it
  const [watching, setWatching] = useState(0);
  const [watched, setWatched] = useState(false);
  const onClip = (on: boolean) => {
    if (on) setWatched(true);
    setWatching((n) => Math.max(0, n + (on ? 1 : -1)));
  };
  // with reduced motion the chat shows finished, with both answers yes
  const turn: Turn = still ? 7 : played;
  const first = still ? true : said1;
  const third = still ? true : said3;

  // the chat moves on by itself while it is on screen, saying yes for the visitor if they don't answer
  useEffect(() => {
    // once the run has started it finishes even off screen; the rest waits until the chat is in view
    if ((!seen && turn !== 2) || still || turn === 7 || first === false || watching > 0) return;
    const id = window.setTimeout(() => {
      if (turn === 1) setFirst(true);
      if (turn === 6) setThird(true);
      setTurn((t) => (t + 1) as Turn);
    }, WAIT[turn]);
    return () => window.clearTimeout(id);
  }, [turn, seen, still, first, watching]);

  const answerFirst = (yes: boolean) => {
    setFirst(yes);
    if (yes) setTurn(2);
  };
  const answerThird = (yes: boolean) => {
    setThird(yes);
    setTurn(7);
  };
  const reset = () => {
    setTurn(1);
    setFirst(undefined);
    setThird(undefined);
    setWatching(0);
    setWatched(false);
  };

  const runState: ToolUIPart["state"] = first === undefined ? "approval-requested" : first === false ? "output-denied" : turn === 2 ? "input-available" : "output-available";
  const decideState: ToolUIPart["state"] = third === undefined ? "approval-requested" : third === false ? "output-denied" : "output-available";
  const ended = turn === 7 || first === false;

  return (
    <div ref={box} className="overflow-hidden rounded-2xl bg-white shadow-[0_0_0_1px_rgba(0,0,0,.05),0_16px_40px_rgba(0,0,0,.08)]" role="group" aria-label="A chat in Claude: asking it to run an automation in takewon">
      <div className="flex items-center justify-between px-5 pt-4 text-[13px] text-[var(--mute)]">
        <span className="flex items-center gap-2 font-semibold text-[var(--ink)] [&_svg]:size-4">
          <BrandIcon icon={siClaude} />
          Claude
        </span>
        {(turn > 1 || first === false) && (
          <button type="button" onClick={reset} className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2 py-1 hover:bg-[var(--accent-soft)] hover:text-[var(--ink)]">
            {ended ? <Play className="size-3.5" aria-hidden="true" /> : <RotateCcw className="size-3.5" aria-hidden="true" />}
            Start over
          </button>
        )}
      </div>
      <Conversation className="h-[460px]">
        <ConversationContent className="gap-5 px-5 pb-6">
          <You>{ASK}</You>
          <Message from="assistant">
            <MessageContent className="w-full text-[15px]">
              <p>I&apos;ll start Captions for social on your newest upload, Crew interview.mp4.</p>
              <Tool className="mb-0">
                <ToolHeader type="tool-start_automation" title="Start an automation" state={runState} />
                <ToolContent>
                  <ToolInput input={{ automation: "Captions for social", upload: "Crew interview.mp4" }} />
                  {turn >= 3 && first && <ToolOutput output={{ status: "done", clips: 3, waiting_in_review: 3 }} errorText={undefined} />}
                </ToolContent>
              </Tool>
              <Confirmation approval={first === undefined ? { id: "run-1" } : { id: "run-1", approved: first }} state={runState === "input-available" ? "approval-responded" : runState} className="mt-1">
                <ConfirmationTitle>
                  <ConfirmationRequest>Run Captions for social on Crew interview.mp4?</ConfirmationRequest>
                  <ConfirmationAccepted>You said yes, so takewon started the run.</ConfirmationAccepted>
                  <ConfirmationRejected>You said no, so nothing ran.</ConfirmationRejected>
                </ConfirmationTitle>
                <ConfirmationActions>
                  <ConfirmationAction variant="outline" onClick={() => answerFirst(false)}>
                    No
                  </ConfirmationAction>
                  <ConfirmationAction onClick={() => answerFirst(true)}>Run it</ConfirmationAction>
                </ConfirmationActions>
              </Confirmation>
            </MessageContent>
          </Message>

          {first === false && (
            <Message from="assistant">
              <MessageContent className="text-[15px]">Okay, I didn&apos;t start anything.</MessageContent>
            </Message>
          )}

          {turn >= 3 && first && (
            <Message from="assistant">
              <MessageContent className="text-[15px]">
                <p>Done. It made 3 clips, and they are waiting in Review for someone to approve:</p>
                <ul className="grid grid-cols-3 gap-2">
                  {CLIPS.map((c) => (
                    <ClipVideo key={c.name} name={c.name} src={c.src} onPlaying={onClip} />
                  ))}
                </ul>
                {!watched && (
                  <p className="flex items-center gap-1.5 text-[13px] font-medium text-[var(--accent)]" data-clip-hint>
                    <CornerLeftUp aria-hidden className="size-4 motion-safe:animate-bounce" />
                    Click a clip to play it
                  </p>
                )}
              </MessageContent>
            </Message>
          )}

          {turn >= 4 && first && (
            <You>
              <Typed text={ASK2} still={still} />
            </You>
          )}
          {turn >= 5 && first && (
            <Message from="assistant">
              <MessageContent className="w-full text-[15px]">
                <Tool className="mb-0">
                  <ToolHeader type="tool-list_approvals" title="List approvals" state="output-available" />
                </Tool>
                <p>Only the 3 clips from this run. Should I approve them?</p>
              </MessageContent>
            </Message>
          )}

          {turn >= 6 && first && (
            <You>
              <Typed text={ASK3} still={still} />
            </You>
          )}
          {turn >= 6 && first && (
            <Message from="assistant">
              <MessageContent className="w-full text-[15px]">
                <Tool className="mb-0">
                  <ToolHeader type="tool-decide_approval" title="Approve or send back" state={decideState} />
                </Tool>
                <Confirmation approval={third === undefined ? { id: "decide-1" } : { id: "decide-1", approved: third }} state={decideState} className="mt-1">
                  <ConfirmationTitle>
                    <ConfirmationRequest>Approve clips 1 and 2, and send clip 3 back with your note?</ConfirmationRequest>
                    <ConfirmationAccepted>You said yes.</ConfirmationAccepted>
                    <ConfirmationRejected>You said no, so nothing changed.</ConfirmationRejected>
                  </ConfirmationTitle>
                  <ConfirmationActions>
                    <ConfirmationAction variant="outline" onClick={() => answerThird(false)}>
                      No
                    </ConfirmationAction>
                    <ConfirmationAction onClick={() => answerThird(true)}>Yes</ConfirmationAction>
                  </ConfirmationActions>
                </Confirmation>
                {third && <p>Done. Clips 1 and 2 are approved, and clip 3 went back to the team with your note about the captions.</p>}
              </MessageContent>
            </Message>
          )}
        </ConversationContent>
      </Conversation>
    </div>
  );
}
