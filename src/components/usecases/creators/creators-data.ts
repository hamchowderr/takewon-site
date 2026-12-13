/**
 * The words on takewon.com/use-cases/creators. One real talk to camera, Chowderr's interview at a
 * Claude event (4K, 3:55), run through the creator ready-mades on the demo team. Every output,
 * step name and file name here comes from those runs in the app. Nothing here is a number we made up.
 */

import type { ReadyMadeArt } from "../template/ReadyMadeDialog";
import type { LibraryFolder, ReadyMade } from "../template/types";

export const MEDIA = "/media/creators";

/** The recording's name in the Library. */
export const RECORDING = "Claude Event Interview";

export const HERO = {
  title: "Hit record. The clips make themselves.",
  lede: "Upload one talk to camera. Out come vertical clips that keep you in frame, opening lines to test, cutaways over the talk and a cleaned-up cut, made the same way for every video.",
};

/** The three vertical clips on the page. */
export const CLIPS = [1, 2, 3] as const;

/** The three opening lines, one copy of the video each. */
export const OPENINGS = [
  "Stop paying for tokens while you build agents.",
  "I don't see apps. I see APIs.",
  "Why I keep going to events that aren't advanced.",
] as const;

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
    id: "clips",
    name: "Clips That Follow You",
    tab: "Vertical Clips",
    made: "Clips That Follow The Speaker",
    body: "The talk cut at its pauses into vertical clips for Reels, Shorts and TikTok. The frame follows you as you move, and the words light up as you say them.",
    folder: "Clips That Follow The Speaker",
  },
  {
    id: "openings",
    name: "Opening Line Tests",
    tab: "Opening Lines",
    made: "Opening Line Tests",
    body: "A copy of the video for each opening line you write, the line across the top for the first seconds, and a captioned copy of each. Post them and keep the one that holds people.",
    folder: "Opening Line Tests",
  },
  {
    id: "broll",
    name: "Talking Head With B-Roll",
    tab: "B-Roll",
    made: "Talking Head With B-Roll",
    body: "Cutaways laid over the talk where they match what you say, with captions under it. The footage is matched by how it looks, with no AI.",
    folder: "Talking Head With B-Roll",
  },
  {
    id: "clean",
    name: "Clean Up Pauses And Retakes",
    tab: "Cleaned Up",
    made: "Clean Up Pauses And Retakes",
    body: "The long pauses and the takes you started over come out, without opening a timeline. The 3:55 talk came back as 3:52, still in 4K.",
    folder: "Clean Up Pauses And Retakes",
  },
];

/** Everything the recording's runs filed in the Library, one folder per ready-made, as the app names it. */
export const LIBRARY: LibraryFolder[] = [
  { folder: "Uploads", files: ["Claude Event Interview.mp4"] },
  {
    folder: "Clips That Follow The Speaker",
    files: ["Claude Event Interview Instagram Reels clip 1.mp4", "Claude Event Interview Instagram Reels clip 2.mp4"],
  },
  {
    folder: "Opening Line Tests",
    files: [
      "Claude Event Interview t01.mp4",
      "Claude Event Interview t02.mp4",
      "Claude Event Interview t03.mp4",
      "Claude Event Interview t01_captioned.mp4",
      "Claude Event Interview t02_captioned.mp4",
      "Claude Event Interview t03_captioned.mp4",
    ],
  },
  { folder: "Talking Head With B-Roll", files: ["Claude Event Interview clip.mp4", "Claude Event Interview captioned.mp4"] },
  { folder: "Clean Up Pauses And Retakes", files: ["Claude Event Interview clip.mp4"] },
];

/** The ready-mades on this page and the steps inside each, by their names in the app. */
export const READY_MADES: ReadyMade[] = [
  { name: "Clips That Follow The Speaker", when: "A new video comes in", steps: ["Clips for a platform", "Follow the speaker", "Caption video"], body: "Cut at pauses into vertical clips that keep you in frame, captioned." },
  { name: "Opening Line Tests", when: "A new video comes in", steps: ["Opening Lines To Test", "Caption video"], body: "A copy of the video for each opening line you write." },
  { name: "Talking Head With B-Roll", when: "A new video comes in", steps: ["Add B-Roll", "Caption video"], body: "Cutaways where they match what you say, with captions." },
  { name: "Clean Up Pauses And Retakes", when: "A new video comes in", steps: ["Clean Up Pauses And Retakes"], body: "Long pauses and started-over takes taken out." },
];

/** The real output each ready-made made from the recording, playing as you point at it. */
export const READY_ART: Record<string, ReadyMadeArt> = {
  "Clips That Follow The Speaker": { video: "clip-1", poster: "clip-1", alt: "A vertical clip that keeps him centred, the words lighting up in yellow", aspect: "9 / 16" },
  "Opening Line Tests": { video: "opening-2", poster: "opening-2", alt: "The video opening with the line: I don't see apps. I see APIs." },
  "Talking Head With B-Roll": { video: "broll", poster: "broll", alt: "The talk with a cutaway of code on a laptop over it" },
  "Clean Up Pauses And Retakes": { video: "clean", poster: "clean", alt: "The talk to camera with its long pauses taken out" },
};

export const QUESTIONS = [
  {
    q: "Does it post for me?",
    a: "No. takewon makes the files and files them in your Library, ready to add on each platform.",
  },
  {
    q: "Will the vertical clips keep me in frame?",
    a: "Yes. Clips That Follow The Speaker moves the frame with you, so you stay in the middle when you turn or step aside.",
  },
  {
    q: "What if the captions get a word wrong?",
    a: "Put an approval in the automation and fix the words before the files go anywhere. Names you use a lot can be checked there too.",
  },
  {
    q: "Can I keep my own look?",
    a: "Yes. Your brand kit sets the colours, font and logo, and every automation uses it on every video.",
  },
  {
    q: "Do I need to edit anything?",
    a: "No. Each ready-made is plain steps that run by themselves when a video comes in. Open one to change a step.",
  },
  {
    q: "Does it make videos from a prompt?",
    a: "No. Everything is made from your own recording. Nothing is drawn or voiced by AI.",
  },
];
