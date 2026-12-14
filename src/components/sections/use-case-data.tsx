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
    title: "An AI that knows the video library behind the internet.",
    body: "There are hundreds of video commands. The agent knows all of them: say the edit you want in plain words, and it writes the exact command, tries it and saves it as a step. Put it in an automation and it runs on every new video, with no AI used per video. It runs on your own computer, or on a server you own.",
    without: "Search for the right command, copy it into a terminal, guess at the settings, and start again when the text comes out the wrong colour.",
    input: "Any edit, said in plain words",
    outputs: [
      { label: "The Command, Written for You", shape: "doc" },
      { label: "Saved as a Step for Your Team", shape: "doc" },
      { label: "The Same Edit on Every New Video", shape: "tall", logos: ["tiktok", "instagram", "youtube"] },
      { label: "Your Rules and Clients, Remembered", shape: "doc" },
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
  "local-ai": "Say the edit, it writes the command and saves it",
};


/** The small picture for each kind of output. */
export function ShapeArt({ shape }: { shape: Shape }) {
  if (shape === "audio") return <AudioLines size={22} />;
  if (shape === "doc") return <FileText size={22} />;
  if (shape === "approve") return <BadgeCheck size={22} />;
  if (shape === "edit") return <SquarePen size={22} />;
  return <Play size={16} fill="currentColor" />;
}


