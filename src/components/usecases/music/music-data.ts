/**
 * The words on takewon.com/use-cases/music. One real song, Stephen Leap's "Real Estate", its cover
 * art and its music video, run through the music ready-mades on the demo team. Every output, step
 * name and file name here comes from those runs in the app. Nothing here is a number we made up.
 *
 * The song has explicit words, so the page only plays stretches of it that have none: the first
 * 33 seconds of the release video, one verse of the lyric video, and two of the three teasers.
 */

import type { ReadyMadeArt } from "../template/ReadyMadeDialog";
import type { LibraryFolder, ReadyMade } from "../template/types";

export const MEDIA = "/media/music";

/** The song's name in the Library. */
export const SONG = "Real Estate";

/** How It Runs shows app recordings of the song's runs; it stays off the page until they are recorded. */
export const HOW_SCENES_READY = false;

export const HERO = {
  title: "Drop the master. Get the whole rollout.",
  lede: "Upload the finished song, its cover art and the music video. Out come a release video, a lyric video, teasers for Reels and Shorts and a Spotify Canvas, made the same way for every release.",
};

/** The three teasers, and the one that is not played here because its words are explicit. */
export const TEASERS = [
  { n: 1, plays: true },
  { n: 2, plays: false },
  { n: 3, plays: true },
] as const;

export type Output = {
  id: string;
  name: string;
  tab: string;
  made: string;
  body: string;
  /** Its folder in the song's Library (see SONG_LIBRARY). */
  folder: string;
};

export const OUTPUTS: Output[] = [
  {
    id: "release",
    name: "Release Video",
    tab: "Release Video",
    made: "Music Release Pack",
    body: "The cover art with a sound wave that moves with the song, for YouTube. A vertical one for Reels, Shorts and TikTok, drawn straight from the art. And a thumbnail.",
    folder: "Music Release Pack",
  },
  {
    id: "lyric",
    name: "Lyric Video",
    tab: "Lyric Video",
    made: "Lyric Video With Highlighted Words",
    body: "The words come up over the cover art and light up as they are sung. It waits for someone on the team to check the words before it goes anywhere.",
    folder: "Lyric Video With Highlighted Words",
  },
  {
    id: "teasers",
    name: "Song Teasers",
    tab: "Song Teasers",
    made: "Song Teasers For Reels And Shorts",
    body: "Three 15 second teasers from different parts of the song, each a vertical video of the cover art with its sound wave. Post them and see which part pulls people in.",
    folder: "Song Teasers For Reels And Shorts",
  },
  {
    id: "canvas",
    name: "Spotify Canvas",
    tab: "Spotify Canvas",
    made: "Spotify Canvas From Cover Art",
    body: "Silent vertical loops sized to Spotify's rules: one from the cover art, slowly zooming in and back out, and one from a single shot of the music video.",
    folder: "Spotify Canvas From Cover Art",
  },
];

/** Everything the song's runs filed in the artist's folder, one folder per ready-made, as the app names it. */
export const SONG_LIBRARY: LibraryFolder[] = [
  { folder: "Uploads", files: ["Real Estate.mp3", "Real Estate Cover Art.jpg", "Real Estate Music Video.mp4"] },
  { folder: "Music Release Pack", files: ["Real Estate with cover art.mp4", "Real Estate with cover art vertical.mp4", "Real Estate thumbnail.jpg"] },
  { folder: "Lyric Video With Highlighted Words", files: ["Real Estate captioned.mp4"] },
  { folder: "Song Teasers For Reels And Shorts", files: ["Real Estate p01 with cover art.mp4", "Real Estate p02 with cover art.mp4", "Real Estate p03 with cover art.mp4"] },
  { folder: "Spotify Canvas From Cover Art", files: ["Real Estate Cover Art Spotify Canvas.mp4"] },
  { folder: "Spotify Canvas From A Music Video", files: ["Real Estate Music Video Spotify Canvas.mp4"] },
  { folder: "Audio To Video With Cover Art", files: ["Real Estate with cover art.mp4"] },
];

/** The ready-mades on this page and the steps inside each, by their names in the app. */
export const READY_MADES: ReadyMade[] = [
  { name: "Music Release Pack", when: "A new song comes in", steps: ["Audio with cover art", "Audio with cover art", "Video thumbnail"], body: "A 16:9 video for YouTube, a vertical one and a thumbnail." },
  { name: "Lyric Video With Highlighted Words", when: "A new song comes in", steps: ["Audio with cover art", "Caption video", "Approval"], body: "The words light up as they are sung, checked by you first." },
  { name: "Song Teasers For Reels And Shorts", when: "A new song comes in", steps: ["Song Teasers", "Audio with cover art"], body: "Three 15 second vertical teasers from different parts of the song." },
  { name: "Spotify Canvas From Cover Art", when: "New cover art comes in", steps: ["Make A Spotify Canvas"], body: "An 8 second loop of the art, sized to Spotify's rules." },
  { name: "Spotify Canvas From A Music Video", when: "A new music video comes in", steps: ["Make A Spotify Canvas"], body: "A short silent loop from the part of the video you pick." },
  { name: "Audio To Video With Cover Art", when: "A new song comes in", steps: ["Audio with cover art"], body: "The song as a video of its cover art with a moving sound wave." },
];

/** The real output each ready-made made from the song, playing as you point at it. */
export const READY_ART: Record<string, ReadyMadeArt> = {
  "Music Release Pack": { video: "release-vertical", poster: "release-vertical", alt: "The vertical release video: the cover art with its sound wave", aspect: "9 / 16" },
  "Lyric Video With Highlighted Words": { video: "lyric-verse", poster: "lyric-verse", alt: "A verse of the lyric video, each word lighting up in yellow as it is sung" },
  "Song Teasers For Reels And Shorts": { video: "teaser-3", poster: "teaser-3", alt: "The third teaser: the cover art with a moving sound wave", aspect: "9 / 16" },
  "Spotify Canvas From Cover Art": { video: "canvas-cover", poster: "canvas-cover", alt: "The Canvas from the cover art, slowly zooming in and out", aspect: "9 / 16" },
  "Spotify Canvas From A Music Video": { video: "canvas-video", poster: "canvas-video", alt: "The Canvas from the music video: one shot of the artist in a kitchen", aspect: "9 / 16" },
  "Audio To Video With Cover Art": { video: "audio-to-video", poster: "audio-to-video", alt: "The song as a 16:9 video of its cover art with a moving sound wave" },
};

export const QUESTIONS = [
  {
    q: "Do I need the rights to the song and the art?",
    a: "Yes. takewon only edits the files you give it: your song, your cover art and your footage.",
  },
  {
    q: "Where does the cover art come from?",
    a: "Make the artist a client and put the cover art in their brand kit, or pick the art in the step. Every video of that artist's songs then uses it.",
  },
  {
    q: "Does it make the visuals with AI?",
    a: "No. Every video is made from your cover art and your own footage. Nothing is drawn from a prompt.",
  },
  {
    q: "What if the lyrics come out wrong?",
    a: "The lyric video waits for someone on your team to watch it and approve it, so nothing with a wrong word goes out.",
  },
  {
    q: "Will Spotify take the Canvas?",
    a: "It is made 9:16, 1080 pixels tall, 8 seconds or less and silent, which is inside Spotify's Canvas rules.",
  },
  {
    q: "Can a label run this for a whole roster?",
    a: "Yes. Make each artist a client with their own brand kit, and their automations use that artist's art and colours.",
  },
  {
    q: "Can I change the Canvas later?",
    a: "Yes. Run it again on new art, or on another part of the video, and add the new loop in Spotify for Artists.",
  },
];
