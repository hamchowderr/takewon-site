/**
 * The words on takewon.com/use-cases/recorded-sessions. Every output, step name and setting
 * here comes from the app: the ready-mades in its automation catalogue, run on a real talk
 * (a 51 minute AI Cafe session given to a live room, questions included) in the demo team.
 * Nothing here is a number we made up.
 */

import type { ReadyMadeArt } from "../template/ReadyMadeDialog";
import type { LibraryFolder, ReadyMade, TranscriptLine } from "../template/types";

export const MEDIA = "/media/recorded-sessions";

/** The recording, as it is named in the demo team's Library. */
export const SOURCE = "AI Cafe Live Talk";

/** How It Runs shows app recordings of the session's runs; it stays off the page until they are recorded. */
export const HOW_SCENES_READY = false;

export const HERO = {
  title: "Every session you teach, cut into chapters and clips.",
  lede: "Upload the recording. You get the replay with even sound, chapters with show notes, captioned highlight clips, a transcript and a carousel, without opening an editor.",
};

/** The outputs of one session, each a real file from the talk's runs. */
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
    body: "The best moments, picked from what was said, cut and captioned. These are for LinkedIn, so the whole stage stays in frame.",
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
  { at: "0:00", title: "Introduction and Speaker Background" },
  { at: "1:29", title: "Origin of the NCA Toolkit" },
  { at: "3:45", title: "What FFMPEG Is and How It Works" },
  { at: "6:40", title: "Templates and Setup" },
  { at: "8:41", title: "Q&A: Servers, Hard Drives, S3" },
  { at: "12:18", title: "Q&A: Premiere, n8n and AI's Role" },
  { at: "16:57", title: "Live Demo: Clip Generation Form" },
  { at: "24:37", title: "Why Use It and How AI Helps" },
  { at: "29:17", title: "Demo Results and Building Automations" },
  { at: "36:19", title: "Stephen's Community and Open Source Choices" },
  { at: "40:32", title: "Hard Drive Workflows and New Automation" },
  { at: "47:33", title: "Processing Time and Server Performance" },
].map((c, i) => ({ ...c, t: i * 8 }));

/** The highlight clips, in the order the run made them. The run made five; the one about other automation platforms is left off this page. */
export const CLIPS = [1, 2, 3, 4];

/** Lines from the transcript takewon made of the session, as it made them. */
export const TRANSCRIPT: TranscriptLine[] = [
  { at: "8:42", t: 0.4, text: "You mentioned that you're using a private server." },
  { at: "8:47", t: 5.8, text: "Is it just because the storage reasons or is it for security or?" },
  { at: "8:51", t: 9.5, text: "No. We put it on a server because I don't run it on my computer." },
  { at: "9:08", t: 26.7, text: "Most people are doing this in some automated way so simple example." },
  { at: "9:13", t: 31.6, text: "You have Zoom meetings that you want to turn into content." },
  { at: "9:16", t: 34.1, text: "When that Zoom meeting is done, it gets uploaded into the toolkit" },
  { at: "9:21", t: 39.1, text: "and then that automation happens. You get sent a link back and that's it." },
];

export const CAROUSEL_SLIDES = [
  "One free tool replaces your pile of media subscriptions",
  "FFMPEG, turned into an API",
  "What FFMPEG can already do",
  "Why it runs on a server",
  "The AI builds the automation, not the video",
  "Watch the whole talk",
];

/** Everything the ready-mades on this page left in the demo team's Library for the talk, by folder. */
export const SESSION_LIBRARY: LibraryFolder[] = [
  { folder: "Uploads", files: [`${SOURCE}.mp4`] },
  { folder: "Finished/Sermon, Webinar Or Lecture Pack", files: [`${SOURCE} MP3.mp3`, `${SOURCE} thumbnail.jpg`, "Its transcript, as text, SRT or VTT"] },
  { folder: "Finished/Coaching Session Pack", files: ["Its chapters and show notes", "Its transcript, as text, SRT or VTT"] },
  { folder: "LinkedIn", files: CLIPS.map((n) => `${SOURCE} LinkedIn clip ${n} captioned.mp4`) },
  { folder: "Finished/Carousel From A Video", files: [`${SOURCE} carousel slide 1 to 6.png`, `${SOURCE} carousel.pdf`, `${SOURCE} carousel slides.zip`], count: 8 },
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
    a: "Yes. The talk on this page is 51 minutes. Chapters, clips and the transcript are made from the whole recording.",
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

/** The real output each ready-made made from the talk, playing as you point at it. */
export const READY_ART: Record<string, ReadyMadeArt> = {
  "Coaching Session Pack": { video: "clip-2", poster: "clip-2", alt: "A captioned highlight clip from the talk" },
  "Sermon, Webinar Or Lecture Pack": { video: "session-clip", poster: "session-clip", alt: "The talk, its sound evened out" },
  "Carousel From A Video": { video: "carousel-slides", poster: "carousel-1", alt: "The talk's carousel, all 6 slides in turn", aspect: "4 / 5" },
  "Clean Up Pauses And Retakes": { video: "session-clip", poster: "session-clip", alt: "The talk the ready-mades ran on" },
  "Caption Every New Upload": { video: "clip-1", poster: "clip-1", alt: "A captioned clip from the talk" },
  "Transcribe A Link": { video: "session-clip", poster: "session-clip", alt: "The talk the transcript was made from" },
};
