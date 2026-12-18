import Image from "next/image";
import type { ReactNode } from "react";
import { AutomationFlow } from "../template/AutomationFlow";
import { Video } from "../template/Player";
import { Loop } from "../template/Recording";
import { cn } from "@/lib/utils";
import { BUILT, BUILT_ASK, BUILT_STEPS, BUILT_WHEN, EDITS, KNOWN, MEDIA, RECORDING } from "./editing-ai-data";

function Caption({ children }: { children: ReactNode }) {
  return <figcaption className="mt-2.5 text-[13px] leading-relaxed text-[var(--mute)]">{children}</figcaption>;
}

/** The agent panel for one ask, from the real chat, playing on a loop while it is on screen. */
function Chat({ id, label }: { id: string; label: string }) {
  return (
    <Loop
      src={`${MEDIA}/chat-${id}.mp4`}
      poster={`${MEDIA}/chat-${id}.jpg`}
      label={label}
      width={580}
      height={1000}
      className="block h-auto w-full rounded-xl bg-white shadow-[0_1px_2px_rgb(11_11_18/0.06),0_8px_24px_-12px_rgb(11_11_18/0.18)]"
    />
  );
}

/** The result of one edit, or the automation made from one, beside the chat that made it. */
export function EditMedia({ id }: { id: string }) {
  if (id === "built") {
    return (
      <div className="grid items-start gap-5 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <Chat id="built" label={`The agent panel: asked for an automation in plain words, it built ${BUILT} and tried it`} />
        <figure className="!m-0">
          <AutomationFlow when={BUILT_WHEN} steps={BUILT_STEPS} />
          <Caption>
            {BUILT}: the saved mirror step, after a trim, on every new upload. It runs with no AI.
          </Caption>
        </figure>
      </div>
    );
  }
  const edit = EDITS.find((e) => e.id === id)!;
  return (
    <div
      className={cn(
        "grid items-start gap-5",
        // A square result is narrower than a wide one, so the chat gets half the row.
        edit.square ? "sm:grid-cols-2" : "sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]",
      )}
    >
      <Chat id={id} label={`The agent panel: "${edit.ask}" and its answer`} />
      <figure className="!m-0">
        <Video
          src={`${MEDIA}/${id}.mp4`}
          poster={`${MEDIA}/${id}.jpg`}
          label={`${edit.name}: ten seconds of ${RECORDING} after the step`}
          square={edit.square}
        />
        <Caption>The saved step, run on ten seconds of a real interview.</Caption>
      </figure>
    </div>
  );
}

/** The command the agent wrote, in the dark card. */
export function Command({ ask, command, step, reused = false }: { ask: string; command: string; step: string; reused?: boolean }) {
  return (
    <div className="mt-5">
      <p className="!mt-0 mb-4 border-l-2 border-white/20 pl-3.5 !text-[15px] italic">
        <q>{ask}</q>
      </p>
      <p className="!mt-5 !text-[12px] font-mono uppercase tracking-[.08em] !text-white/50">{reused ? "The command it already had" : "The command it wrote"}</p>
      <code className="mt-2 block rounded-xl bg-white/[.06] p-3.5 font-mono text-[12.5px] leading-[1.6] break-all whitespace-pre-wrap text-white/85">
        {command}
      </code>
      <p className="!mt-3 !text-[14px]">
        {reused ? "Already saved for the team as" : "Saved for the team as"}{" "}
        <b className="font-semibold text-white">{step}</b>.
      </p>
    </div>
  );
}

/** The plain-words ask for the automation, in the dark card. */
export function BuiltAsk() {
  return (
    <p className="!mt-4 border-l-2 border-white/20 pl-3.5 !text-[15px] italic">
      <q>{BUILT_ASK}</q>
    </p>
  );
}

/** One screen from the app showing what the agent knows. */
export function KnownMedia({ id }: { id: string }) {
  const k = KNOWN.find((x) => x.id === id)!;
  return (
    <Image
      src={`${MEDIA}/${k.image}`}
      alt={k.alt}
      width={k.width}
      height={k.height}
      sizes="(min-width: 1024px) 720px, 100vw"
      className="aspect-[16/10] h-auto w-full rounded-xl bg-white object-contain p-3"
    />
  );
}
