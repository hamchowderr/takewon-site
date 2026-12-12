"use client";

import { HowStickyScroll } from "@/components/hyperblur/how-sticky-scroll";
import { Recording } from "../template/Recording";
import { MEDIA, RUN_STEPS } from "./sessions-data";

/** The app at work on the session: the Coaching Session Pack running, the Library filling, then review. */
export function HowItRuns() {
  return (
    <HowStickyScroll
      headingId="how-title"
      title="How it runs, in the app"
      subtitle="Recorded on the same session. Nothing here is a mock-up."
      steps={[
        {
          title: "It runs when the call ends",
          description: "Connect Zoom, Google Meet or Microsoft Teams and the cloud recording comes in by itself. Coaching Session Pack starts on it.",
          points: RUN_STEPS,
          address: "app.takewon.com/automations",
          screen: (active) => <Recording media={MEDIA} active={active} name="session-run" label="Coaching Session Pack running on the session: chapters, best moments, captions and the transcript, each step finishing in turn" />,
        },
        {
          title: "Everything lands in your Library",
          description: "The replay, the MP3, the clips and the carousel are filed under the session's name. Search it by what was said and it opens at that moment.",
          points: ["Filed by ready-made", "Search every session by what was said"],
          address: "app.takewon.com/library",
          screen: (active) => <Recording media={MEDIA} active={active} name="session-library" label="The session's files in the Library, then a search that opens the session where it was said" />,
        },
        {
          title: "You check before anything goes out",
          description: "Add an approval step and the clips wait in Review, so you can leave out a moment someone would rather not share.",
          points: ["Comment on the paused moment", "Approve, or send it back"],
          address: "app.takewon.com/review",
          screen: (active) => <Recording media={MEDIA} active={active} name="session-review" label="Reviewing the session's clips: a comment on the paused moment, then Approve" />,
        },
      ]}
    />
  );
}
