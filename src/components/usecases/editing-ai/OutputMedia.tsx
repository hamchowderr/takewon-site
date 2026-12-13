import Image from "next/image";
import type { ReactNode } from "react";
import { AutomationFlow } from "../template/AutomationFlow";
import { ClipTile } from "../template/ClipTile";
import { Video } from "../template/Player";
import { BUILT, BUILT_STEPS, BUILT_WHEN, CLIPS, MEDIA, REQUEST } from "./editing-ai-data";

function Caption({ children }: { children: ReactNode }) {
  return <figcaption className="mt-2.5 text-[13px] text-[var(--mute)]">{children}</figcaption>;
}

/** The real chat, automation and files one output tab shows. */
export function OutputMedia({ id }: { id: string }) {
  switch (id) {
    case "ask":
      return (
        <figure>
          <Video
            src={`${MEDIA}/hero.mp4`}
            poster={`${MEDIA}/ask.jpg`}
            label="The agent panel: the request is typed, the agent checks its steps, asks for a yes, builds the automation and starts a test run"
          />
          <Caption>
            <q>{REQUEST}</q> The whole chat, sped up where the agent is working.
          </Caption>
        </figure>
      );
    case "built":
      return (
        <div className="flex flex-col gap-5">
          <AutomationFlow when={BUILT_WHEN} steps={BUILT_STEPS} />
          <figure>
            <Image
              src={`${MEDIA}/built.png`}
              alt={`${BUILT} on the app's canvas: New upload, then Take out long pauses, Vertical clips (up to 3 min), Follow me and Caption in our brand`}
              width={1600}
              height={354}
              sizes="(min-width: 1024px) 640px, 100vw"
              className="h-auto w-full rounded-xl"
            />
            <Caption>{`${BUILT}, as the agent left it in the app`}</Caption>
          </figure>
        </div>
      );
    case "clips":
      return (
        <div className="flex flex-col gap-6">
          <p className="text-[14px] leading-relaxed text-[var(--soft)]">
            A few seconds from each part. Press one to watch it with sound.
          </p>
          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            {CLIPS.map((n) => (
              <figure key={n}>
                <ClipTile
                  src={`${MEDIA}/clip-${n}.mp4`}
                  poster={`${MEDIA}/clip-${n}.jpg`}
                  title={`Vertical clip, part ${n}`}
                  label={`Part ${n} of the vertical clips: the frame stays on him as he moves, captions in the team's brand`}
                />
                <Caption>{`Part ${n}`}</Caption>
              </figure>
            ))}
          </div>
        </div>
      );
    default:
      return (
        <figure>
          <Video
            src={`${MEDIA}/clean.mp4`}
            poster={`${MEDIA}/clean.jpg`}
            label="The talk to camera with its long pauses taken out"
          />
          <Caption>The opening of the cleaned-up cut</Caption>
        </figure>
      );
  }
}
