/**
 * The words on takewon.com/use-cases/recorded-sessions. Every output, step name and setting
 * here comes from the app: the ready-mades in its automation catalogue, run on a real teaching
 * call (day 8 of "30 days building with Claude Code", a 66 minute cut) in the demo team.
 * Nothing here is a number we made up.
 */

import type { ReadyMadeArt } from "../template/ReadyMadeDialog";
import type { LibraryFolder, ReadyMade, TranscriptLine } from "../template/types";

export const MEDIA = "/media/recorded-sessions";

/** The recording, as it is named in the demo team's Library. */
export const SOURCE = "Day 8 Remotion Session";

/** How It Runs shows app recordings of the session's runs; it stays off the page until they are recorded. */
export const HOW_SCENES_READY = false;

export const HERO = {
  title: "Every session you teach, cut into chapters and clips.",
  lede: "Upload the call. You get the replay with even sound, chapters with show notes, captioned highlight clips, a transcript and a carousel, without opening an editor.",
};

/** The outputs of one session, each a real file from the day 8 runs. */
export type Output = {
  id: string;
  name: string;
  /** The short name on its tab. */
  tab: string;
  made: string;
  body: string;
  /** Its folder in the session's Library (see SESSION_LIBRARY). */
  folder: string;
};

export const OUTPUTS: Output[] = [
  {
    id: "replay",
    name: "Full Replay",
    tab: "Full Replay",
    made: "Sermon, Webinar Or Lecture Pack",
    body: "The whole session with its sound evened out, so nobody turns it up for one speaker and down for the next. You also get an MP3 for a podcast feed and a thumbnail.",
    folder: "Finished/Sermon, Webinar Or Lecture Pack",
  },
  {
    id: "chapters",
    name: "Chapters With Show Notes",
    tab: "Chapters",
    made: "Coaching Session Pack",
    body: "The session split where the topic changes, each chapter with a title and a few bullets. Paste the list into YouTube as chapters, or put the notes under your replay.",
    folder: "Finished/Coaching Session Pack",
  },
  {
    id: "clips",
    name: "Highlight Clips",
    tab: "Highlight Clips",
    made: "Coaching Session Pack",
    body: "The best moments, picked from what was said, cut and captioned. These are for LinkedIn, so the screen keeps its shape and the code stays readable.",
    folder: "LinkedIn",
  },
  {
    id: "transcript",
    name: "Transcript",
    tab: "Transcript",
    made: "Coaching Session Pack",
    body: "Every word, timed line by line, to search, quote, or download as text, SRT or VTT.",
    folder: "Finished/Coaching Session Pack",
  },
  {
    id: "carousel",
    name: "Carousel",
    tab: "Carousel",
    made: "Carousel From A Video",
    body: "What the session taught, as an Instagram or LinkedIn carousel in your brand colour and font, ending on a slide that sends people to the replay.",
    folder: "Finished/Carousel From A Video",
  },
];

/** The chapters the Coaching Session Pack wrote, with where each starts in the session. */
export type Chapter = { at: string; title: string; /** seconds into chapters.mp4, eight a chapter */ t: number };

export const CHAPTERS: Chapter[] = [
  { at: "0:00", title: "Greetings and catching up" },
  { at: "2:07", title: "Workshop premise and Remotion intro" },
  { at: "4:44", title: "Remotion licensing, API and editor starter" },
  { at: "8:48", title: "Setting up project and Remotion skill" },
  { at: "17:50", title: "Planning fixes for educational videos" },
  { at: "25:17", title: "Discovering Remotion AI SDK integration" },
  { at: "33:35", title: "Branching and reviewing the agent plan" },
  { at: "39:10", title: "Testing results and avatar video" },
  { at: "46:56", title: "SVG registries and narration generation" },
  { at: "58:55", title: "Cloning prompt-to-video starter" },
  { at: "1:01:16", title: "Wrap-up and HeyGen plans" },
].map((c, i) => ({ ...c, t: i * 8 }));

/** The five highlight clips, in the order the run made them. */
export const CLIPS = [1, 2, 3, 4, 5];

/** Lines from the transcript takewon made of the session, as it made them. */
export const TRANSCRIPT: TranscriptLine[] = [
  { at: "18:18", t: 0, text: "I'm just going to do something. I'm thinking real quick of what I want to change and how I want" },
  { at: "18:24", t: 6.5, text: "it to, because I think what's interesting is like with these, you have to be," },
  { at: "18:33", t: 14.9, text: "Claude, that's actually really good with that stuff in the background. Claude Code," },
  { at: "18:39", t: 20.9, text: "Claude Code in Chrome, which is like a Chrome MCP that clicks into that stuff." },
];

export const CAROUSEL_SLIDES = [
  "Make motion graphics with Claude Code and Remotion",
  "Give Claude the Remotion page as a skill",
  "Be specific, or it won't fix it",
  "Build it on a separate branch",
  "Plan first, then let agents work in parallel",
  "Where this goes next: product demos",
  "Watch the whole session",
];

/** Everything the ready-mades on this page left in the demo team's Library for day 8, by folder. */
export const SESSION_LIBRARY: LibraryFolder[] = [
  { folder: "Uploads", files: [`${SOURCE}.mp4`] },
  { folder: "Finished/Sermon, Webinar Or Lecture Pack", files: [`${SOURCE} MP3.mp3`, `${SOURCE} thumbnail.jpg`, "Its transcript, as text, SRT or VTT"] },
  { folder: "Finished/Coaching Session Pack", files: ["Its chapters and show notes", "Its transcript, as text, SRT or VTT"] },
  { folder: "LinkedIn", files: CLIPS.map((n) => `${SOURCE} LinkedIn clip ${n} captioned.mp4`) },
  { folder: "Finished/Carousel From A Video", files: [`${SOURCE} carousel slide 1 to 7.png`, `${SOURCE} carousel.pdf`, `${SOURCE} carousel slides.zip`], count: 9 },
];

/** Coaching Session Pack, step by step, as the run page shows it. */
export const RUN_STEPS = ["Chapters and show notes", "Best Moments", "Caption video", "Transcribe"];

/** The ready-mades for recorded sessions and the steps inside each, by their names in the app. */
export const READY_MADES: ReadyMade[] = [
  { name: "Coaching Session Pack", when: "A new session video comes in", steps: ["Chapters and show notes", "Best Moments", "Caption video", "Transcribe"], body: "Chapters with show notes, a transcript and captioned highlight clips." },
  { name: "Sermon, Webinar Or Lecture Pack", when: "A new session video comes in", steps: ["Even out loudness for platforms", "Convert to MP3", "Transcribe", "Video thumbnail"], body: "Even sound, an MP3 for the feed, a transcript and a thumbnail." },
  { name: "Carousel From A Video", when: "A new recording comes in, audio or video", steps: ["Make A Carousel"], body: "What you taught, as slides in your brand." },
  { name: "Clean Up Pauses And Retakes", when: "A new session video comes in", steps: ["Clean Up Pauses And Retakes"], body: "Long pauses cut to a breath, repeated lines kept as the last take." },
  { name: "Caption Every New Upload", when: "A new session video comes in", steps: ["Caption video"], body: "Captions burned into every video." },
  { name: "Transcribe A Link", when: "Another tool sends a link", steps: ["Download media", "Transcribe"], body: "A link in, a transcript out." },
];

export const QUESTIONS = [
  {
    q: "Can it handle long sessions?",
    a: "Yes. The session on this page is over an hour. Chapters, clips and the transcript are made from the whole recording.",
  },
  {
    q: "Can I leave parts out, like a private screen?",
    a: "Yes. Cut those parts out before you upload, or add Clean Up Pauses And Retakes first and trim the rest. Nothing goes out until you post it, and with an approval step the files wait in Review for you to check.",
  },
  {
    q: "Who picks the clips?",
    a: "Your AI reads the transcript once and picks the moments worth sharing, and writes the chapters. The cutting, captions and sound are plain editing steps.",
  },
  {
    q: "Where do the files go?",
    a: "Into your Library, named after the session and filed by ready-made, in your own storage. You upload them to your course, replay page or channels.",
  },
  {
    q: "Do Zoom recordings come in by themselves?",
    a: "Yes. Connect Zoom, Google Meet or Microsoft Teams and cloud recordings come in when the call ends. Recordings saved to a Dropbox, Google Drive or OneDrive folder you pick come in too.",
  },
  {
    q: "Do people on the call need to agree before I post?",
    a: "Yes, that is yours to ask. takewon cuts what you upload; it does not know who said yes. Ask everyone who can be seen or heard before you share a clip of them.",
  },
];

/** The real output each ready-made made from day 8, playing as you point at it. */
export const READY_ART: Record<string, ReadyMadeArt> = {
  "Coaching Session Pack": { video: "clip-2", poster: "clip-2", alt: "A captioned highlight clip from the session" },
  "Sermon, Webinar Or Lecture Pack": { video: "session-clip", poster: "session-clip", alt: "The session, its sound evened out" },
  "Carousel From A Video": { video: "carousel-slides", poster: "carousel-1", alt: "The session's carousel, all 7 slides in turn", aspect: "4 / 5" },
  "Clean Up Pauses And Retakes": { video: "session-clip", poster: "session-clip", alt: "The session the ready-mades ran on" },
  "Caption Every New Upload": { video: "clip-1", poster: "clip-1", alt: "A captioned clip from the session" },
  "Transcribe A Link": { video: "session-clip", poster: "session-clip", alt: "The session the transcript was made from" },
};
