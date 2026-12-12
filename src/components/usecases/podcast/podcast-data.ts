/**
 * The words on takewon.com/use-cases/podcasts. Every output, step name and setting here comes
 * from the app: the ready-mades in the app's automation catalogue, run on a real episode of
 * the "What's Appening" podcast (episode 8) in the demo team. Nothing here is a number we made up.
 */

import type { ReadyMadeArt } from "../template/ReadyMadeDialog";
import type { LibraryFolder, ReadyMade, TranscriptLine } from "../template/types";

export const MEDIA = "/media/podcasts";

export const HERO = {
  title: "One episode in. Everything the show needs out.",
  lede: "The mastered audio, the YouTube video, clips, teasers, a transcript and thumbnails, every week, without opening an editor.",
};

/** The outputs of one episode, each a real file from the episode 8 run. */
export type Output = {
  id: string;
  name: string;
  /** The short name on its tab, so all seven fit on one row. */
  tab: string;
  made: string;
  body: string;
  /** Its folder in the episode's Library (see EPISODE_LIBRARY). */
  folder: string;
};

export const OUTPUTS: Output[] = [
  {
    id: "episode",
    name: "Finished Episode",
    tab: "Finished Episode",
    made: "Podcast Package",
    body: "Your intro and outro on each end, your music quietly underneath, and the sound brought to -14 LUFS. You get the video and an MP3 for the feed.",
    folder: "Finished/Podcast Package",
  },
  {
    id: "clips",
    name: "Clips That Follow the Speaker",
    tab: "Speaker Clips",
    made: "Clips That Follow The Speaker",
    body: "Cut at pauses into vertical clips. The frame holds on whoever is talking and cuts across when the other person speaks, then captions go on.",
    folder: "Instagram/Reels",
  },
  {
    id: "teasers",
    name: "Teasers in Three Lengths",
    tab: "Teasers",
    made: "Teasers In Three Lengths",
    body: "A 15, 30 and 60 second teaser from the start of the episode, each ending on a pause, each captioned. Post the length each platform likes.",
    folder: "Finished/Teasers In Three Lengths",
  },
  {
    id: "youtube",
    name: "Video for YouTube",
    tab: "YouTube Video",
    made: "Episode Video For YouTube",
    body: "Starts by itself once the MP3 is made: your cover art with a sound wave moving in your brand colour, for shows recorded as audio only.",
    folder: "Finished/Episode Video For YouTube",
  },
  {
    id: "carousel",
    name: "Carousel",
    tab: "Carousel",
    made: "Carousel From A Video",
    body: "The episode's main points as an Instagram or LinkedIn carousel, in your brand colour and font, with your logo.",
    folder: "Finished/Carousel From A Video",
  },
  {
    id: "thumbnails",
    name: "Thumbnails",
    tab: "Thumbnails",
    made: "Branded Thumbnails For Finished Videos",
    body: "Three YouTube thumbnails from the episode's best frames, with the person cut out and the episode's name in your font. Pick one.",
    folder: "Finished/Branded Thumbnails For Finished Videos",
  },
  {
    id: "transcript",
    name: "Transcript",
    tab: "Transcript",
    made: "Episode To Audio And Transcript",
    body: "The whole episode, timed line by line, to read, search or download as text, SRT or VTT, ready for show notes.",
    folder: "Finished/Episode To Audio And Transcript",
  },
];

/** Lines from the transcript takewon made of the episode, as it made them. */
export const TRANSCRIPT: TranscriptLine[] = [
  { at: "1:13", t: 0, text: "so it's about data structures and about how the internet works, rather than the ability to write" },
  { at: "1:18", t: 5, text: "lines of code because you have those other things are they're going to it's going to overlap." },
  { at: "1:23", t: 10, text: "Like that. And that's why I say that it's going to overlap whether it's you being curious," },
  { at: "1:28", t: 15, text: "like for instance, get like GitHub is a good example for me. I've been a GitHub for years," },
];

/** The carousel's slides, in order, as the episode 8 run drew them. */
/**
 * Everything episode 8 left in the demo team's Library, by folder, as preview's Library lists it
 * (repeat runs left out). Podcast Package keeps only the MP3 there.
 */
export const EPISODE_LIBRARY: LibraryFolder[] = [
  { folder: "Uploads", files: ["Whats Appening Ep 8.mp4"] },
  { folder: "Finished/Podcast Package", files: ["Whats Appening Ep 8 MP3.mp3"] },
  { folder: "Finished/Episode To Audio And Transcript", files: ["Whats Appening Ep 8 MP3.mp3", "Its transcript, as text, SRT or VTT"] },
  { folder: "Finished/Episode Video For YouTube", files: ["Whats Appening Ep 8 MP3 with cover art.mp4"] },
  { folder: "Finished/Teasers In Three Lengths", files: ["Whats Appening Ep 8 15s_captioned.mp4", "Whats Appening Ep 8 30s_captioned.mp4", "Whats Appening Ep 8 60s_captioned.mp4"] },
  { folder: "Finished/Carousel From A Video", files: ["Whats Appening Ep 8 carousel slide 1 to 8.png", "Whats Appening Ep 8 carousel.pdf", "Whats Appening Ep 8 carousel slides.zip"], count: 10 },
  { folder: "Finished/Branded Thumbnails For Finished Videos", files: ["Whats Appening Ep 8 yt_v1.jpg", "Whats Appening Ep 8 yt_v2.jpg", "Whats Appening Ep 8 yt_v3.jpg"] },
  { folder: "Finished/Brand Every Clip", files: ["Whats Appening Ep 8 with logo 1.mp4", "Whats Appening Ep 8 with logo 2.mp4"] },
  {
    folder: "Instagram/Reels",
    files: [
      "Whats Appening Ep 8 Instagram Reels clip 1.mp4",
      "Whats Appening Ep 8 Instagram Reels clip 2.mp4",
      "Whats Appening Ep 8 Instagram Reels clip 1 captioned.mp4",
      "Whats Appening Ep 8 Instagram Reels clip 2 captioned.mp4",
    ],
  },
  { folder: "TikTok", files: ["Whats Appening Ep 8 TikTok clip 1.mp4", "Whats Appening Ep 8 TikTok clip 2.mp4"] },
];

export const CAROUSEL_SLIDES = [
  "You don't need to code to build with AI",
  "You're talking in a natural language",
  "Learn these first",
  "Read the OpenAI forum",
  "Learn with good people",
  "3 personas inside one GPT",
  "Build it once by hand",
  "Hear the whole conversation",
];

/** Podcast Package, step by step, as the run page shows it. */
export const RUN_STEPS = [
  { title: "The episode lands", body: "Uploaded, or in from Zoom, Google Meet, Microsoft Teams, Dropbox or a folder the desktop app watches." },
  { title: "Add your intro and outro", body: "The ones you set once on the Brand page go on each end." },
  { title: "Add background music", body: "Your track plays quietly under the voices." },
  { title: "Even out loudness for platforms", body: "To -14 LUFS for YouTube and Spotify, or -16 for Apple Podcasts. You set it once." },
  { title: "Convert to MP3", body: "The file for your podcast host, beside the finished video." },
];

/** What a podcast team is judged on, and how takewon helps with each, in plain facts. */
export const MEASURES = [
  { title: "Time from recording to release", body: "Everything starts the moment the episode lands, so release day isn't waiting on an edit." },
  { title: "Clips every week", body: "Every episode is cut into clips at the pauses, so there are clips each week, not only when someone has time." },
  { title: "The same sound every episode", body: "Every episode is brought to the same loudness, so listeners don't reach for the volume between shows." },
  { title: "Old episodes put to work", body: "Run the same automations on your back catalogue and search everything that was ever said." },
];

/** The podcast ready-mades and the steps inside each, by their names in the app. */
export const READY_MADES: ReadyMade[] = [
  { name: "Podcast Package", when: "A new episode video comes in", steps: ["Add your intro and outro", "Add background music", "Even out loudness for platforms", "Convert to MP3"], body: "The finished episode, as a video and an MP3." },
  { name: "Podcast Master And Transcript", when: "A new recording comes in, audio or video", steps: ["Clean up a voice recording", "Transcribe"], body: "Audio or video in. A cleaned-up voice at -16 LUFS as an MP3, and its transcript." },
  { name: "Clips That Follow The Speaker", when: "A new episode video comes in", steps: ["Clips for a platform", "Follow the speaker", "Caption video"], body: "Vertical clips that follow whoever is talking." },
  { name: "Teasers In Three Lengths", when: "A new episode video comes in", steps: ["Length Cuts", "Caption video"], body: "15, 30 and 60 seconds, captioned." },
  { name: "Episode To Audio And Transcript", when: "A new recording comes in, audio or video", steps: ["Convert to MP3", "Transcribe"], body: "An MP3 and a transcript side by side." },
  { name: "Episode Video For YouTube", when: "Episode To Audio And Transcript makes the MP3", steps: ["Audio with cover art"], body: "Follows the MP3: cover art and a moving sound wave." },
  { name: "Carousel From A Video", when: "A new recording comes in, audio or video", steps: ["Make A Carousel"], body: "The main points as slides." },
  { name: "Branded Thumbnails For Finished Videos", when: "Another automation finishes a video", steps: ["Make Thumbnails"], body: "Three thumbnails to pick from." },
];

export const QUESTIONS = [
  {
    q: "Does it work for audio-only shows?",
    a: "Yes. Podcast Master And Transcript and Episode To Audio And Transcript take audio or video, and Episode Video For YouTube turns the MP3 into a video. Steps that need a picture, like following the speaker, run on video.",
  },
  {
    q: "What if two or three people are on camera?",
    a: "Follow the speaker holds on whoever is talking and cuts across when someone else speaks. You can give the step a way for when it fails, so the clips carry on as they were cut instead of stopping.",
  },
  {
    q: "Does it write show notes?",
    a: "Add the Chapters and show notes step. It groups the episode into chapters with a title and a few bullets each, to copy as YouTube chapters or download as show notes. That step uses your AI once per episode; the rest is plain editing.",
  },
  {
    q: "Does it post to Spotify or YouTube?",
    a: "No. You get the files, named and filed in your storage, and you upload them to your podcast host and channels.",
  },
  {
    q: "I record in another app. Can I still use it?",
    a: "Yes. Save or export the episode to a Dropbox folder you picked, or to a folder the desktop app watches, and it comes in by itself. You can also upload it or paste a link.",
  },
  {
    q: "Is AI used on every episode?",
    a: "Not by the podcast ready-mades: cutting, following, captions, music and loudness are plain editing steps. Steps that pick or write, like Best Moments or show notes, use your AI once per episode, and only when you add them.",
  },
  {
    q: "Can I use my own intro, outro and music?",
    a: "Yes. Set them once on the Brand page, and every episode gets them. A client's own kit goes on that client's page.",
  },
  {
    q: "Can someone check the clips before they go out?",
    a: "Add an approval step. The clips wait in Review, where your editor or client can leave a comment on the paused moment and approve or send them back.",
  },
];

/** The real output each ready-made made from episode 8, playing as you point at it. */
export const READY_ART: Record<string, ReadyMadeArt> = {
  "Podcast Package": { video: "finished-episode", poster: "finished-episode", alt: "The finished episode opening on the show's intro" },
  "Podcast Master And Transcript": { video: "episode-clip", poster: "episode-clip", alt: "The host and guest on the episode's call" },
  "Clips That Follow The Speaker": { video: "speaker-clip", poster: "speaker-clip", alt: "A vertical clip holding on the person talking", aspect: "9 / 16" },
  "Teasers In Three Lengths": { video: "teaser-15", poster: "teaser-15", alt: "The 15 second captioned teaser" },
  "Episode To Audio And Transcript": { video: "transcript-clip", poster: "transcript-clip", alt: "The host and guest talking, the part the transcript lines come from" },
  "Episode Video For YouTube": { video: "youtube-episode", poster: "youtube-episode", alt: "Cover art with a moving sound wave" },
  "Carousel From A Video": { video: "carousel-slides", poster: "carousel-1", alt: "The episode's carousel, all 8 slides in turn", aspect: "4 / 5" },
  "Branded Thumbnails For Finished Videos": { video: "clear-thumbnails", poster: "clear-thumbnail-1", alt: "The episode's three thumbnails in turn" },
};
