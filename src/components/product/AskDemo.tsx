"use client";

import { siClaude } from "simple-icons";
import { BrandIcon } from "@/components/brand/Logo";

import { RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ToolUIPart } from "ai";
import { Confirmation, ConfirmationAccepted, ConfirmationAction, ConfirmationActions, ConfirmationRejected, ConfirmationRequest, ConfirmationTitle } from "@/components/ai-elements/confirmation";
import { Conversation, ConversationContent } from "@/components/ai-elements/conversation";
import { Message, MessageContent } from "@/components/ai-elements/message";
import { Tool, ToolContent, ToolHeader, ToolInput, ToolOutput } from "@/components/ai-elements/tool";

const ASK = "Run my captions automation on my latest upload.";
const INPUT = { automation: "Captions for social", upload: "Crew interview.mp4" };
const OUTPUT = { status: "done", clips: 3, waiting_in_review: 3 };

type Step = "ask" | "yes" | "running" | "done" | "no";

/**
 * An example chat in an AI app, built from Vercel AI Elements as shipped: the ask, the tool call
 * takewon offers, the confirmation the app shows before anything starts, and the answer. The
 * visitor answers the confirmation; nothing is processed, it only shows how a chat goes.
 */
export function AskDemo() {
  const [step, setStep] = useState<Step>("ask");
  const timers = useRef<number[]>([]);
  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => clear, []);

  const run = () => {
    setStep("yes");
    timers.current.push(window.setTimeout(() => setStep("running"), 700), window.setTimeout(() => setStep("done"), 2200));
  };
  const reset = () => {
    clear();
    setStep("ask");
  };

  const state: ToolUIPart["state"] = step === "ask" ? "approval-requested" : step === "yes" ? "approval-responded" : step === "running" ? "input-available" : step === "no" ? "output-denied" : "output-available";
  const approval = step === "ask" ? { id: "run-1" } : { id: "run-1", approved: step !== "no" };

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-[0_0_0_1px_rgba(0,0,0,.05),0_16px_40px_rgba(0,0,0,.08)]" role="group" aria-label="A chat in Claude: asking it to run an automation in takewon">
      <div className="flex items-center justify-between px-5 pt-4 text-[13px] text-[var(--mute)]">
        <span className="flex items-center gap-2 font-semibold text-[var(--ink)] [&_svg]:size-4">
          <BrandIcon icon={siClaude} />
          Claude
        </span>
        {step !== "ask" && (
          <button type="button" onClick={reset} className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2 py-1 hover:bg-[var(--panel)] hover:text-[var(--ink)]">
            <RotateCcw className="size-3.5" aria-hidden="true" />
            Start over
          </button>
        )}
      </div>
      <Conversation className="h-[400px]">
        <ConversationContent className="gap-5 px-5 pb-6">
          <Message from="user">
            <MessageContent className="text-[15px]">{ASK}</MessageContent>
          </Message>
          <Message from="assistant">
            <MessageContent className="w-full text-[15px]">
              <p>I&apos;ll start Captions for social on your newest upload, Crew interview.mp4.</p>
              <Tool className="mb-0">
                <ToolHeader type="tool-start_automation" title="Start an automation" state={state} />
                <ToolContent>
                  <ToolInput input={INPUT} />
                  {step === "done" && <ToolOutput output={OUTPUT} errorText={undefined} />}
                </ToolContent>
              </Tool>
              <Confirmation approval={approval} state={state} className="mt-1">
                <ConfirmationTitle>
                  <ConfirmationRequest>Run Captions for social on Crew interview.mp4?</ConfirmationRequest>
                  <ConfirmationAccepted>You said yes, so takewon started the run.</ConfirmationAccepted>
                  <ConfirmationRejected>You said no, so nothing ran.</ConfirmationRejected>
                </ConfirmationTitle>
                <ConfirmationActions>
                  <ConfirmationAction variant="outline" onClick={() => setStep("no")}>
                    No
                  </ConfirmationAction>
                  <ConfirmationAction onClick={run}>Run it</ConfirmationAction>
                </ConfirmationActions>
              </Confirmation>
            </MessageContent>
          </Message>
          {step === "done" && (
            <Message from="assistant">
              <MessageContent className="text-[15px]">
                <p>Done. It made 3 clips, and they are waiting in Review for someone to approve:</p>
                <ul className="flex flex-col gap-1.5">
                  {["Crew interview clip 1.mp4", "Crew interview clip 2.mp4", "Crew interview clip 3.mp4"].map((f) => (
                    <li key={f} className="w-fit rounded-md bg-[var(--panel)] px-2.5 py-1 text-[14px] text-[var(--accent-ink)]">
                      {f}
                    </li>
                  ))}
                </ul>
              </MessageContent>
            </Message>
          )}
          {step === "no" && (
            <Message from="assistant">
              <MessageContent className="text-[15px]">Okay, I didn&apos;t start anything.</MessageContent>
            </Message>
          )}
        </ConversationContent>
      </Conversation>
    </div>
  );
}
