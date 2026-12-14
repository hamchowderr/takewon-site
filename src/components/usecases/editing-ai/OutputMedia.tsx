import Image from "next/image";
import type { ReactNode } from "react";
import { AutomationFlow } from "../template/AutomationFlow";
import { Video } from "../template/Player";
import { BUILT, BUILT_ASK, BUILT_STEPS, BUILT_WHEN, EDITS, KNOWN, MEDIA, RECORDING } from "./editing-ai-data";

function Caption({ children }: { children: ReactNode }) {
  return <figcaption className="mt-2.5 text-[13px] leading-relaxed text-[var(--mute)]">{children}</figcaption>;
}

/** The result of one edit, or the automation made from one, beside its card. */
export function EditMedia({ id }: { id: string }) {
  if (id === "built") {
    return (
      <div className="flex flex-col gap-5">
        <AutomationFlow when={BUILT_WHEN} steps={BUILT_STEPS} />
        <figure>
          <Video
            src={`${MEDIA}/chat.mp4`}
            poster={`${MEDIA}/chat.jpg`}
            label="The agent panel: each edit asked for in plain words, tried, saved as a step, then put in an automation"
          />
          <Caption>The whole chat, from the first edit to {BUILT}.</Caption>
        </figure>
      </div>
    );
  }
  const edit = EDITS.find((e) => e.id === id)!;
  return (
    <figure>
      <Video
        src={`${MEDIA}/${id}.mp4`}
        poster={`${MEDIA}/${id}.jpg`}
        label={`${edit.name}: ten seconds of ${RECORDING} after the step`}
        square={edit.square}
        className={edit.square ? "mx-auto max-w-[420px]" : undefined}
      />
      <Caption>
        Asked: <q>{edit.ask}</q>
      </Caption>
    </figure>
  );
}

/** The command the agent wrote, in the dark card. */
export function Command({ command, step }: { command: string; step: string }) {
  return (
    <div className="mt-5">
      <p className="!mt-0 !text-[12px] font-mono uppercase tracking-[.08em] !text-white/50">The command it wrote</p>
      <code className="mt-2 block rounded-xl bg-white/[.06] p-3.5 font-mono text-[12.5px] leading-[1.6] break-all whitespace-pre-wrap text-white/85">
        {command}
      </code>
      <p className="!mt-3 !text-[14px]">
        Saved for the team as <b className="font-semibold text-white">{step}</b>.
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
