/**
 * The words on takewon.com/use-cases/agencies. The demo team plays an agency with two real
 * clients, a podcast (What's Appening, episode 8) and a live talk (AI Cafe), each with its own
 * brand kit. Every output, step name and folder here comes from their runs in the app.
 * Nothing here is a number we made up.
 */

import type { ReadyMadeArt } from "../template/ReadyMadeDialog";
import type { LibraryFolder, ReadyMade } from "../template/types";

export const MEDIA = "/media/agencies";

/** The client whose week the output tabs follow, as it is named in the demo team. */
export const CLIENT = "What's Appening Podcast";

/** How It Runs shows app recordings of the agency's runs; it stays off the page until they are recorded. */
export const HOW_SCENES_READY = false;

export const HERO = {
  title: "Every client on autopilot. Nothing ships unapproved.",
  lede: "Give each client their own automations with their logo, colours and end card. Clips come out in that client's brand, wait for their yes, and land in their own folder.",
};

/** One client and the clips its Highlights automation made, then branded. */
export const CLIENTS = [
  { id: "wa", name: "What's Appening Podcast", made: "episode 8", card: "Watch the full episode" },
  { id: "cafe", name: "AI Cafe", made: "a live talk", card: "Watch the whole talk" },
] as const;

/** Each client got five branded clips; every one is shown. */
export const CLIP_COUNT = 5;

export type Output = {
  id: string;
  name: string;
  tab: string;
  made: string;
  body: string;
  /** Its folder in the client's delivery folder (see DELIVERY). */
  folder: string;
};

export const OUTPUTS: Output[] = [
  {
    id: "clips",
    name: "Clips In Each Client's Brand",
    tab: "Branded Clips",
    made: "Brand Every Clip",
    body: "The best moments of each client's recording, captioned, with that client's logo in the corner and their own end card. Two clients, two brands, one set of automations.",
    folder: "Brand Every Clip after What's Appening Highlights",
  },
  {
    id: "approval",
    name: "The Client's Approval",
    tab: "Client Approval",
    made: "Brand Every Clip",
    body: "The client opens their own portal link, in your logo and colours, with no account. They watch every file, leave notes on the moment, and approve. A teammate still makes the final call.",
    folder: "Brand Every Clip after What's Appening Highlights",
  },
  {
    id: "editor",
    name: "Timeline For Your Editor",
    tab: "Editor Timeline",
    made: "Coaching Session Pack",
    body: "When a cut needs a person, open the run in Premiere Pro, DaVinci Resolve or Final Cut Pro. The timeline holds the original recording with every cut as its own piece. CapCut gets the finished clips.",
    folder: "What's Appening Highlights",
  },
  {
    id: "board",
    name: "The Project Board",
    tab: "Project Board",
    made: "Brand Every Clip",
    body: "Each episode is a project with a slot for every file the client gets. Runs fill the slots, and each one shows where it stands, from waiting for review to approved.",
    folder: "Brand Every Clip after What's Appening Highlights",
  },
  {
    id: "delivered",
    name: "Delivered To Their Folder",
    tab: "Delivered",
    made: "Brand Every Clip",
    body: "A client's runs file their work under that client's name, one folder per automation, in your own storage. Hand the client their folder, not a pile of links.",
    folder: "Brand Every Clip after What's Appening Highlights",
  },
];

/** The client's delivery folder (Files, Clients/What's Appening Podcast), as the app lists it. */
export const DELIVERY: LibraryFolder[] = [
  { folder: "What's Appening Highlights", files: [1, 2, 3, 4, 5].map((n) => `Whats Appening Ep 8 Instagram Reels clip ${n} captioned.mp4`) },
  { folder: "Brand Every Clip after What's Appening Highlights", files: [1, 2, 3, 4, 5].map((n) => `Whats Appening Ep 8 with logo ${n} with card.mp4`) },
  { folder: "Episode To Audio And Transcript", files: ["Episode To Audio And Transcript MP3.mp3"] },
];

/** The files the run page's "Open in your editor" dialog offers, as it names them. */
export const EDITOR_FILES = [
  { name: "What's Appening Highlights.xml", for: "Timeline for Premiere Pro and DaVinci Resolve" },
  { name: "What's Appening Highlights.fcpxml", for: "Timeline for Final Cut Pro" },
  { name: "How to open.txt", for: "Short steps for opening the timeline" },
  { name: "Finished clips (5)", for: "For CapCut, which opens no timeline: bring these in as footage" },
];

/** The ready-mades on this page and the steps inside each, by their names in the app. */
export const READY_MADES: ReadyMade[] = [
  { name: "Coaching Session Pack", when: "A new video comes in for this client", steps: ["Chapters and show notes", "Best Moments", "Caption video", "Transcribe"], body: "The best moments, cut and captioned, with chapters and a transcript." },
  { name: "Brand Every Clip", when: "Coaching Session Pack finishes this client's clips", steps: ["Add a logo", "Add a card to a video"], body: "The client's logo in the corner and their end card." },
  { name: "Every Shape From One Upload", when: "A new video comes in for this client", steps: ["Fit with a blurred background", "Fit with a blurred background", "Fit with a blurred background"], body: "A vertical 9:16, a square 1:1 and a 4:5, nothing cropped." },
  { name: "Ad Length Cuts In Every Shape", when: "A new ad or promo comes in for this client", steps: ["Length Cuts", "Fit with a blurred background", "Fit with a blurred background", "Fit with a blurred background"], body: "6, 15, 30 and 60 seconds, each as 9:16, 4:5 and 16:9." },
  { name: "Ready To Post", when: "Brand Every Clip finishes a clip", steps: ["Make it web-ready", "Even out loudness for platforms", "Video thumbnail"], body: "Web-ready, at the loudness platforms expect, with a thumbnail." },
  { name: "Delivery Pass For Finished Videos", when: "A finished video lands in a folder", steps: ["Make it web-ready", "Even out loudness for platforms"], body: "Your editor's finished cut, made web-ready at the right loudness." },
];

/** The real output each ready-made made from the clients' recordings, playing as you point at it. */
export const READY_ART: Record<string, ReadyMadeArt> = {
  "Coaching Session Pack": { video: "cafe-clip-2", poster: "cafe-clip-2", alt: "A captioned highlight from the AI Cafe talk", aspect: "9 / 16" },
  "Brand Every Clip": { video: "wa-clip-1", poster: "wa-clip-1", alt: "A What's Appening clip with the show's logo and end card", aspect: "9 / 16" },
  "Every Shape From One Upload": { video: "every-shape", poster: "every-shape", alt: "The episode as a vertical 9:16, the whole frame over a blurred copy of itself", aspect: "9 / 16" },
  "Ad Length Cuts In Every Shape": { video: "ad-15s", poster: "ad-15s", alt: "The 15 second cut of the episode, in 16:9" },
  "Ready To Post": { video: "ready", poster: "ready", alt: "A branded clip made web-ready, with the thumbnail it picked", aspect: "9 / 16" },
  "Delivery Pass For Finished Videos": { video: "ready", poster: "wa-clip-1", alt: "A finished clip made web-ready at the loudness platforms expect", aspect: "9 / 16" },
};

export const QUESTIONS = [
  {
    q: "Does each client get their own brand?",
    a: "Yes. Each client has a brand kit with only what differs from your team's: their logo, colours, font and end card. Their automations use it, so every clip comes out in their brand.",
  },
  {
    q: "Does my client need an account to approve?",
    a: "No. Turn on their portal and send the link. They see only their projects, in your logo and colours, and can approve or ask for changes. A teammate still makes the final call.",
  },
  {
    q: "Can we approve from Slack?",
    a: "Turn on review posts for a Slack, Discord, Microsoft Teams or Telegram channel and review comments and replies go both ways, so the team answers the client without opening the app. Telegram alerts have Approve right in the chat.",
  },
  {
    q: "Do my editors have to change editors?",
    a: "No. Pick your team's editors once in Settings. Every run with cuts opens in Premiere Pro, DaVinci Resolve or Final Cut Pro as a timeline, and CapCut gets the finished clips.",
  },
  {
    q: "Does every editor or client cost more?",
    a: "No. takewon is one price for the whole team, and any number of people can sign in. Client review and the client portal come with the Business edition.",
  },
  {
    q: "Can the client compare a new version with the old one?",
    a: "Yes. Add a new version to the file and Compare plays the two side by side, so the client sees what changed.",
  },
];
