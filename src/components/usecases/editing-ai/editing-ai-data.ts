/**
 * The words on takewon.com/use-cases/local-ai (Editing With AI). One real request typed to the
 * agent on the demo team, the automation it built from it, and that automation's test run on
 * Chowderr's talk to camera at a Claude event (4K, 3:55). Every step name, file name and number
 * here comes from that chat and run in the app.
 */

import type { ReadyMadeArt } from "../template/ReadyMadeDialog";
import type { LibraryFolder, ReadyMade } from "../template/types";

export const MEDIA = "/media/editing-ai";

/** The recording the agent tested its automation on, by its name in the Library. */
export const RECORDING = "Claude Event Interview";

/** What was typed to the agent, word for word. */
export const REQUEST =
  "Every time I upload a talk to camera, take out the long pauses, make one set of vertical clips that follow me, captioned in our brand, for TikTok, Instagram Reels and YouTube Shorts alike. Test it on Claude Event Interview.";

/** The automation the agent built from it, as the app names it. */
export const BUILT = "Talk To Camera To Vertical Clips";

/** Its trigger and steps, with the names the agent gave them. */
export const BUILT_WHEN = "A new video comes in";
export const BUILT_STEPS = [
  "Take out long pauses",
  "Vertical clips (up to 3 min)",
  "Follow me",
  "Caption in our brand",
];

export const HERO = {
  title: "Describe the edit once. It runs on every recording.",
  lede: "Tell the agent how you edit. It builds an automation from plain steps, tests it on one of your recordings, then runs it on every new one by itself, with no AI used per video.",
};

/** The vertical clips the test run made. */
export const CLIPS = [1, 2] as const;

export type Output = {
  id: string;
  name: string;
  tab: string;
  made: string;
  body: string;
  /** Its folder in the recording's Library (see LIBRARY). */
  folder: string;
};

export const OUTPUTS: Output[] = [
  {
    id: "ask",
    name: "One Request",
    tab: "The Request",
    made: "the agent",
    body: "One message, typed once. The agent checks the steps it has, shows what it will make, and waits for a yes before it saves anything.",
    folder: "Uploads",
  },
  {
    id: "built",
    name: "The Automation It Built",
    tab: "The Automation",
    made: "the agent",
    body: "Four plain steps that start when a new video comes in. Open it to change a step, or ask the agent to.",
    folder: BUILT,
  },
  {
    id: "clean",
    name: "The Pauses Taken Out",
    tab: "Cleaned Up",
    made: BUILT,
    body: "Its first step, on the test recording: three long pauses came out, 2.2 seconds in all, and the 3:55 talk came back in 4K.",
    folder: BUILT,
  },
  {
    id: "clips",
    name: "Vertical Clips That Follow You",
    tab: "Vertical Clips",
    made: BUILT,
    body: "The cleaned-up talk in two vertical parts, the frame on him as he moves and captions in the team’s brand. One set, made for TikTok, Reels and Shorts alike.",
    folder: BUILT,
  },
];

/** Everything the test run filed in the Library, as the app names it. */
export const LIBRARY: LibraryFolder[] = [
  { folder: "Uploads", files: ["Claude Event Interview.mp4"] },
  {
    folder: BUILT,
    files: [
      "Claude Event Interview clip.mp4",
      "Claude Event Interview TikTok clip 1.mp4",
      "Claude Event Interview TikTok clip 2.mp4",
      "Claude Event Interview TikTok clip 1 captioned.mp4",
      "Claude Event Interview TikTok clip 2 captioned.mp4",
    ],
  },
];

/** Ready-mades to start from instead, by their names and steps in the app. */
export const READY_MADES: ReadyMade[] = [
  { name: "Clips That Follow The Speaker", when: "A new video comes in", steps: ["Clips for a platform", "Follow the speaker", "Caption video"], body: "Vertical clips that keep you in frame, captioned." },
  { name: "Clean Up Pauses And Retakes", when: "A new video comes in", steps: ["Clean Up Pauses And Retakes"], body: "Long pauses and started-over takes taken out." },
  { name: "Opening Line Tests", when: "A new video comes in", steps: ["Opening Lines To Test", "Caption video"], body: "A copy of the video for each opening line you write." },
  { name: "Talking Head With B-Roll", when: "A new video comes in", steps: ["Add B-Roll", "Caption video"], body: "Cutaways where they match what you say, with captions." },
];

/** The real output each ready-made made from the same talk (the Creators page's files). */
export const READY_ART: Record<string, ReadyMadeArt> = {
  "Clips That Follow The Speaker": { video: "creators/clip-1", poster: "creators/clip-1", alt: "A vertical clip that keeps him centred, the words lighting up in yellow", aspect: "9 / 16" },
  "Clean Up Pauses And Retakes": { video: "creators/clean", poster: "creators/clean", alt: "The talk to camera with its long pauses taken out" },
  "Opening Line Tests": { video: "creators/opening-2", poster: "creators/opening-2", alt: "The video opening with the line: I don't see apps. I see APIs." },
  "Talking Head With B-Roll": { video: "creators/broll", poster: "creators/broll", alt: "The talk with a cutaway of code on a laptop over it" },
};

export const QUESTIONS = [
  {
    q: "Is AI used on every video?",
    a: "No. The agent works while it builds and tests the automation. After that, the steps are plain editing and run on each new video with no AI.",
  },
  {
    q: "Does the agent change things without asking?",
    a: "No. It shows each change it wants to make and waits for your yes before it saves it or runs a test.",
  },
  {
    q: "Can I change the edit later?",
    a: "Yes. Ask the agent for the change, or open the automation and change a step yourself.",
  },
  {
    q: "Can I ask from another AI app?",
    a: "Yes. takewon works over MCP, so an AI app that supports it can build and run automations the same way.",
  },
  {
    q: "Where does it run?",
    a: "On your own computer, or on a server you own. The machine needs to be on for the automations to run.",
  },
  {
    q: "Does it make videos from a prompt?",
    a: "No. Everything is made from your own recordings. Nothing is drawn or voiced by AI.",
  },
];
