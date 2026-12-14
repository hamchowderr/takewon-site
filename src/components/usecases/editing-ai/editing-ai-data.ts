/**
 * The words on takewon.com/use-cases/local-ai (Editing With AI). The hero is a real moment from
 * Chowderr's live talk, where a guest put what the agent does into one answer. The edits are real
 * asks typed to the agent on the demo team: each command is the step it saved, word for word, and
 * each result is that step run on Chowderr's talk to camera at a Claude event (0:49 to 0:59).
 * What the agent knows comes from the same team's Agent and Clients pages.
 */

export const MEDIA = "/media/editing-ai";

/** The recording each edit ran on, by its name in the Library. */
export const RECORDING = "Claude Event Interview";

export const HERO = {
  title: "An AI that knows the video library behind the internet.",
  lede: "There are hundreds of video commands. The agent knows all of them. Say what you want, and it builds the exact command. Don’t like the green text? Say red, and it writes a new one. Save any edit, and it runs on every video.",
};

export type Edit = {
  id: string;
  tab: string;
  name: string;
  /** What was typed to the agent, word for word. */
  ask: string;
  /** The command the agent wrote, with its settings filled in. */
  command: string;
  /** The step it saved, as the app names it. */
  step: string;
  body: string;
  /** It comes out square. */
  square?: boolean;
};

export const EDITS: Edit[] = [
  {
    id: "mirror",
    tab: "Mirror It",
    name: "Mirrored, in Black and White",
    ask: "Now mirror that 10-second clip left to right and make it black and white. Save that as a step too.",
    command:
      'ffmpeg -i video.mp4 -filter_complex "[0:v]hflip,hue=s=0,format=yuv420p[v]" -map "[v]" -map 0:a? -c:v libx264 -c:a aac out.mp4',
    step: "Mirror left to right in black and white",
    body: "Flips the picture and takes the colour out. The sound stays as it was.",
  },
  {
    id: "speed",
    tab: "Speed It Up",
    name: "One and a Half Times Faster",
    ask: "Speed that 10-second clip up to 1.5 times, the sound too. Save it as a step.",
    command:
      'ffmpeg -i video.mp4 -filter_complex "[0:v]setpts=PTS/1.5[v];[0:a]atempo=1.5[a]" -map "[v]" -map "[a]" -c:v libx264 -c:a aac out.mp4',
    step: "Change the speed of a video and its sound",
    body: "Picture and sound sped up together, and the voice keeps its pitch. The speed is a setting you can change.",
  },
  {
    id: "green",
    tab: "Square, Green Words",
    name: "Square, With Words Across the Top",
    ask: "Crop that 10-second clip to a square around the middle and put Build in public across the top in green. Save it as a step.",
    command:
      "ffmpeg -i video.mp4 -filter_complex \"[0:v]crop=w='min(iw,ih)':h='min(iw,ih)',setsar=1,drawtext=text='Build in public':fontcolor=green:fontsize=H*8/100:x=(W-text_w)/2:y=H*0.05:borderw=2:bordercolor=black@0.6[v]\" -map \"[v]\" -map 0:a? -c:v libx264 -c:a aac out.mp4",
    step: "Square crop with words across the top",
    square: true,
    body: "A square around the middle, with the words on top. The words, colour and size are settings.",
  },
  {
    id: "red",
    tab: "No, Red",
    name: "Not Green. Red.",
    ask: "No, I don't want the text green. I want it red. Save that one too.",
    command:
      "ffmpeg -i video.mp4 -filter_complex \"[0:v]crop=w='min(iw,ih)':h='min(iw,ih)',setsar=1,drawtext=text='Build in public':fontcolor=red:fontsize=H*8/100:x=(W-text_w)/2:y=H*0.05:borderw=2:bordercolor=black@0.6[v]\" -map \"[v]\" -map 0:a? -c:v libx264 -c:a aac out.mp4",
    step: "Square crop with red words across the top",
    square: true,
    body: "Say what you want changed in plain words. It writes the new command, and keeps the green one too.",
  },
];

/** The automation it made from a saved edit, as the app names it. */
export const BUILT = "First 30 Seconds Mirrored In Black And White";
export const BUILT_ASK =
  "Make an automation that runs on every new upload: keep the first 30 seconds, then mirror it and make it black and white.";
export const BUILT_WHEN = "A new video comes in";
export const BUILT_STEPS = ["Keep the first 30 seconds", "Mirror in black and white"];

export type Known = {
  id: string;
  tab: string;
  name: string;
  body: string;
  /** The screen it shows, in MEDIA. */
  image: string;
  width: number;
  height: number;
  alt: string;
  where: string;
};

/** What the agent knows about you and your team, from the demo team's Agent and Clients pages. */
export const KNOWN: Known[] = [
  {
    id: "rules",
    tab: "Your Rules",
    name: "Your House Rules",
    body: "Write down once how your team works. The agent follows it in every chat, for everyone on the team.",
    image: "k-instructions.png",
    width: 1400,
    height: 793,
    alt: "The Agent page's Instructions: captions in our brand colour, never all capitals; keep clips under 60 seconds and open on the strongest line; titles say what the viewer gets, no emojis; every clip ends on our logo",
    where: "the Agent page",
  },
  {
    id: "business",
    tab: "Your Business",
    name: "What You Do, and Who For",
    body: "What you offer, who it is for and what you promise. It reads this to pick the moments your audience cares about, and to word titles and hooks.",
    image: "k-business.png",
    width: 1400,
    height: 875,
    alt: "About Your Business on the Agent page: what you do, who it is for, what you promise and where people can find you",
    where: "the Agent page",
  },
  {
    id: "hooks",
    tab: "In Use",
    name: "Hooks That Sound Like You",
    body: "Asked for three hooks, it used the business and the rules: twenty-minute dinners for busy parents, said in plain words.",
    image: "k-hooks.png",
    width: 1000,
    height: 1038,
    alt: "The agent's answer: three hooks for a clip about planning a week of family dinners, each a single spoken line",
    where: "a chat with the agent",
  },
  {
    id: "clients",
    tab: "Your Clients",
    name: "Each Client, Kept Apart",
    body: "Every client has its own brand, folder and automations. The agent uses the right one for the client you are working on.",
    image: "k-client.png",
    width: 1400,
    height: 897,
    alt: "A client's page: its project, the automations that use its brand, and its own brand kit",
    where: "the Clients page",
  },
  {
    id: "skills",
    tab: "Skills",
    name: "Know-How It Loads When Needed",
    body: "It comes knowing how to edit sound and picture with the video library. Tell it how your team does something, and it makes that a skill too.",
    image: "k-skills.png",
    width: 1400,
    height: 532,
    alt: "Skills on the Agent page: built-in know-how for audio edits, video edits and writing the team's own steps",
    where: "the Agent page",
  },
  {
    id: "asks",
    tab: "Asks First",
    name: "You Choose What It Does Alone",
    body: "Building automations, trying them on your files and switching them on: for each, pick whether it asks you first.",
    image: "k-tools.png",
    width: 1400,
    height: 620,
    alt: "Tools on the Agent page: build and change automations, try automations on your files, switch automations on or off, each set to Ask First",
    where: "the Agent page",
  },
];

export const QUESTIONS = [
  {
    q: "What is the video library?",
    a: "FFmpeg. It is the free library most video apps and sites use underneath to cut, convert and change video and sound. The agent writes its commands for you.",
  },
  {
    q: "Is AI used on every video?",
    a: "No. The agent works while it writes and tests an edit. Once saved, the edit is a plain step and runs on each new video with no AI.",
  },
  {
    q: "Does the agent change things without asking?",
    a: "Only if you let it. On the Agent page you choose, for each kind of change, whether it asks you first.",
  },
  {
    q: "Can I change an edit later?",
    a: "Yes. Ask for the change in plain words and it writes a new command, or open the step and change its settings yourself.",
  },
  {
    q: "Can I ask from another AI app?",
    a: "Yes. takewon works over MCP, so an AI app that supports it can build and run automations the same way.",
  },
  {
    q: "Where does it run?",
    a: "On your own computer, or on a server you own. The machine needs to be on for the automations to run.",
  },
];
