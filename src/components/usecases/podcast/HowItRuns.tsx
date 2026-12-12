"use client";

import { HowStickyScroll } from "@/components/hyperblur/how-sticky-scroll";
import { Recording } from "../template/Recording";
import { RUN_STEPS } from "./podcast-data";

/** The app at work on the episode: the run, the back catalogue, then review, each a real recording. */
export function HowItRuns() {
  return (
    <HowStickyScroll
      headingId="how-title"
      title="How it runs, in the app"
      subtitle="Recorded on the same episode. Nothing here is a mock-up."
      steps={[
        {
          title: "It runs when the episode lands",
          description: "Upload it, or let it come in from Zoom, Google Meet, Microsoft Teams, Dropbox or a folder the desktop app watches. Podcast Package starts by itself.",
          points: RUN_STEPS.slice(1).map((s) => s.title),
          address: "app.takewon.com/automations",
          screen: (active) => <Recording active={active} name="podcast-run" label="Podcast Package running on the episode: intro and outro, music, loudness and MP3, each step finishing in turn" />,
        },
        {
          title: "Your back catalogue too",
          description: "Drop old episodes into a Dropbox folder you picked and the same automations run on each one. Every episode is transcribed once, so you can search what was ever said.",
          points: ["Search every episode by what was said", "Open the episode at that moment"],
          address: "app.takewon.com/library",
          screen: (active) => <Recording active={active} name="podcast-library" label="Searching the Library for APIs opens episode 8 at the moment it was said" />,
        },
        {
          title: "Your editor or client checks first",
          description: "Add an approval step and the clips wait in Review. Nothing goes on until someone says yes.",
          points: ["Comment on the paused moment", "Approve, or send it back"],
          address: "app.takewon.com/review",
          screen: (active) => <Recording active={active} name="podcast-review" label="Reviewing the episode's clips: a comment on the paused moment, then Approve" />,
        },
      ]}
    />
  );
}
