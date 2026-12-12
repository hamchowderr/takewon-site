/** The groups takewon is built for: the homepage tabs, the Use cases menu and each group's own page. */
import CameraIcon from "@/components/itshover/camera-icon";
import UsersGroupIcon from "@/components/itshover/users-group-icon";
import Volume2Icon from "@/components/itshover/volume-2-icon";
import VinylIcon from "@/components/itshover/vinyl-icon";
import UsersIcon from "@/components/itshover/users-icon";
import RefreshIcon from "@/components/itshover/refresh-icon";
import { AudioLines, BadgeCheck, FileText, Play, SquarePen } from "lucide-react";
import { Logo } from "@/components/brand/Logo";

export type LogoName = Parameters<typeof Logo>[0]["name"];

export type Shape = "tall" | "wide" | "square" | "audio" | "doc" | "approve" | "edit";
export type Out = { label: string; shape: Shape; logos?: LogoName[] };

export const CASES: { id: string; tab: string; icon: typeof CameraIcon; title: string; body: string; without: string; input: string; outputs: Out[] }[] = [
  {
    id: "creators",
    tab: "Creators",
    icon: CameraIcon,
    title: "Hit record. The clips make themselves.",
    body: "Drop in one long video and walk away. It is filed, transcribed and cut into captioned clips shaped for every feed, with no per-minute fees. The ones that need your touch open straight in your editor.",
    without: "An hour each upload in an editor or an AI chat, or a clipping app billing you by the minute.",
    input: "One long video",
    outputs: [
      { label: "Captioned Vertical Clips", shape: "tall", logos: ["tiktok", "instagram", "youtube"] },
      { label: "Square Cut for the Feed", shape: "square", logos: ["instagram", "facebook"] },
      { label: "Thumbnail", shape: "wide", logos: ["youtube"] },
      { label: "Searchable Transcript", shape: "doc" },
    ],
  },
  {
    id: "agencies",
    tab: "Editing Agencies",
    icon: UsersGroupIcon,
    title: "Every client on autopilot. Nothing ships unapproved.",
    body: "Give each client their own automation with their logo, colours and font built in, plus an approval step before anything goes out. Your editors spend their time on the creative work, and more clients doesn’t mean a bigger software bill.",
    without: "A script or n8n flow per client, approvals lost in email, and a bigger bill with every client you sign.",
    input: "Raw footage from each client",
    outputs: [
      { label: "Clips in the Client’s Brand", shape: "tall", logos: ["tiktok", "instagram", "youtube"] },
      { label: "Waiting for the Client’s Yes", shape: "approve" },
      { label: "Timeline for Your Editor", shape: "edit", logos: ["premiere", "resolve", "finalcut"] },
      { label: "Every Run in One List", shape: "doc" },
    ],
  },
  {
    id: "podcasts",
    tab: "Podcast Teams",
    icon: Volume2Icon,
    title: "The call ends. The episode gets to work.",
    body: "Every new episode gets the same treatment, every time: audio, transcript, captioned clips and the full video, filed where the team expects them.",
    without: "The same upload, pick, caption, crop and rename routine, every single episode.",
    input: "Episode recording",
    outputs: [
      { label: "Audio for Every Podcast App", shape: "audio", logos: ["spotify", "applepodcasts"] },
      { label: "Captioned Clips", shape: "tall", logos: ["tiktok", "instagram", "youtube"] },
      { label: "Full Episode Video", shape: "wide", logos: ["youtube"] },
      { label: "Transcript for Show Notes", shape: "doc" },
    ],
  },
  {
    id: "music",
    tab: "Music Video Teams",
    icon: VinylIcon,
    title: "Drop the master. Get the whole rollout.",
    body: "Hand over the finished track and the artwork. Every version a release needs is made the same way each time, so the team stays on the shoot and the edit.",
    without: "Every version of every release made by hand, one at a time.",
    input: "Finished track and cover art",
    outputs: [
      { label: "Cover Art Video with a Waveform", shape: "wide", logos: ["youtube"] },
      { label: "Vertical Short for Every Feed", shape: "tall", logos: ["tiktok", "instagram", "youtube"] },
      { label: "Lyric Video from Your Lyrics", shape: "wide", logos: ["youtube"] },
      { label: "Spotify Canvas Loop", shape: "tall", logos: ["spotify"] },
    ],
  },
  {
    id: "recorded-sessions",
    tab: "Recorded Sessions",
    icon: UsersIcon,
    title: "Teach the session. The replay builds itself.",
    body: "Connect Zoom, Google Meet or Microsoft Teams once and every recorded session, class or webinar comes in on its own. It gets even sound, chapters with show notes and a transcript, and the best moments become captioned clips, so your next session is the only thing you prepare.",
    without: "Someone downloads each call, uploads it again somewhere else, writes the notes by hand, and the replay sits there uncut.",
    input: "A recorded session, class or webinar",
    outputs: [
      { label: "Chapters and Notes for the Replay", shape: "doc" },
      { label: "Captioned Highlight Clips", shape: "wide", logos: ["linkedin", "youtube"] },
      { label: "Full Replay with Even Sound", shape: "wide", logos: ["youtube"] },
      { label: "Searchable by What Was Said", shape: "doc" },
    ],
  },
  {
    id: "local-ai",
    tab: "Editing With AI",
    icon: RefreshIcon,
    title: "Stop spending your AI limits on the same edit.",
    body: "Editing with an AI agent on your own computer works while you sit with it. Describe the edit once here instead: the agent sets it up and tests it, then plain editing runs it on every new recording, with no AI used per video. It runs on your own computer, or on a server you own.",
    without: "Open the agent, explain the style again, wait, fix, re-run, and use up your plan’s limits or credits doing it, every week.",
    input: "This week’s recordings, and next week’s",
    outputs: [
      { label: "The Same Edit on Every New Recording", shape: "tall", logos: ["tiktok", "instagram", "youtube"] },
      { label: "Your Settings, Remembered", shape: "doc" },
      { label: "Organized in Your Library", shape: "doc" },
      { label: "Timeline for Your Editor", shape: "edit", logos: ["premiere", "resolve", "finalcut"] },
    ],
  },
];


/** One short line per group, shown under its name in the Use cases menu. */
export const CASE_LINES: Record<string, string> = {
  creators: "Clips for every feed from each recording",
  agencies: "Clips in each client’s brand, with their yes first",
  podcasts: "Audio, clips and a transcript from every episode",
  music: "Cover art videos, shorts and lyric videos",
  "recorded-sessions": "Replays with chapters, notes and clips",
  "local-ai": "Describe an edit once, run it on every recording",
};


/**
 * The recordings each group's page shows, by id: the home page's feature and "around the clip" recordings
 * (public/media/features). Each one is a real screen recording of the app.
 */
export const CASE_JOBS: Record<string, string[]> = {
  creators: ["templates", "moments", "follow", "calendar"],
  agencies: ["brand", "review", "editors", "files"],
  podcasts: ["moments", "library", "follow", "runs"],
  music: ["templates", "brand", "editors", "calendar"],
  "recorded-sessions": ["zoom", "moments", "library", "review"],
  "local-ai": ["steps", "templates", "runs", "mcp"],
};

/** The small picture for each kind of output. */
export function ShapeArt({ shape }: { shape: Shape }) {
  if (shape === "audio") return <AudioLines size={22} />;
  if (shape === "doc") return <FileText size={22} />;
  if (shape === "approve") return <BadgeCheck size={22} />;
  if (shape === "edit") return <SquarePen size={22} />;
  return <Play size={16} fill="currentColor" />;
}


/** What someone does by hand for each recording without takewon, in order: the "week without" scene. */
export const CASE_CHORES: Record<string, string[]> = {
  creators: ["Open the editor", "Find the moments", "Caption each clip", "Crop for each feed"],
  agencies: ["Run this client’s script", "Add their logo", "Email it for approval", "Chase the reply"],
  podcasts: ["Upload", "Pick the clips", "Caption them", "Crop and rename"],
  music: ["Cover art video", "Vertical short", "Lyric video", "Canvas loop"],
  "recorded-sessions": ["Download from Zoom", "Upload it again", "Write the notes", "Cut a clip"],
  "local-ai": ["Open the agent", "Explain the style again", "Wait", "Fix and re-run"],
};
