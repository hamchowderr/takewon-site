/**
 * The words on /pricing that are not edition data (see components/pricing/editions.ts): the
 * headline, the server line, the comparison rows and the buying questions.
 */

export const SERVER_LINE = "Runs on your own computer, or on a server you own.";
export const HERO_TITLE = "Free while it’s in beta. We run it for you.";

export const COMPARE_TITLE = "Compared with a typical clipping app";
export const COMPARE: readonly (readonly [string, string, string])[] = [
  ["How you pay", "Monthly, forever", "Free, credits or a licence"],
  ["Per-minute or per-credit fees", "Yes", "None when self-hosted"],
  ["Runs on its own for every new upload", "Only through an API or another tool", "Yes, that’s the point"],
  ["AI sets up the automation for you", "No", "Yes"],
  ["AI runs on every video you edit", "Yes, and you pay for it", "No, plain editing steps"],
  ["A visual canvas of every automation", "No", "Yes"],
  ["Approval steps before anything goes out", "No", "Yes"],
  ["Price goes up with team size", "Yes, per seat", "No, one price"],
  ["Read and change the code", "No", "Yes, it’s source-available"],
  ["Files in your own storage", "No", "Yes, when self-hosted"],
  ["Hands-on help building your version", "Support tickets", "4-week group cohort with Chowderr"],
  ["An agent you own and control", "No", "Yes"],
  ["Add your own skills", "No", "Yes"],
  ["Choose the AI model", "No", "Yes, on your own API key"],
  ["Your own harness", "No", "Yes"],
];

export const PRICING_FAQ: { q: string; a: string }[] = [
  { q: "Is it out yet?", a: "Yes, as a closed beta. Apply for the beta and you’ll get an invite as places open." },
  { q: "Where do beta testers run it?", a: "Beta testers use the hosted edition: we run takewon for them. The free engine behind it is best run on your own computer or a server you own, and we'll help you set it up; during the beta you can use ours. The one-time purchase is a licence key that turns on the paid features in your own copy." },
  {
    q: "If the editing engine is free, what am I paying for?",
    a: "The shell around it. The engine underneath is free and open source: it cuts, captions, transcribes and reframes video through an API, but it has no screens and nothing that runs on its own. We built the fine-tuned shell that makes it run your content. You never pay for the processing itself.",
  },
  { q: "What do I pay for?", a: "A one-time licence key that turns on the paid features in your own copy. takewon is source-available: anyone can read the code and run its core for their own business. The paid features are team members, more than one team, approvals and client review. For now, updates are included. The price doesn’t change with the size of your team." },
  { q: "Can I read and change the code?", a: "Yes. takewon is source-available, not open source. Under the Sustainable Use License you can read every line, change it and run it for your own business, but you can’t resell it or host it for others. Paid features need a licence key or a hosted plan." },
  { q: "Where does it run?", a: "On your own computer, or on a server you own. Your Mac, Windows or Linux computer runs it through the desktop app. Automations run while that machine is on, so one that stays on runs them while you sleep." },
  { q: "How does setup help work?", a: "By email, until it runs. The address arrives in your purchase email." },
  { q: "What about the hosted version?", a: "It is what beta testers use today: we run takewon for you. You will pay for what you process with credits, with starting credits included for now. Details are coming." },
  { q: "Can I finish a clip in my own editor?", a: "Yes. An Export for editors step makes timelines for Premiere Pro, DaVinci Resolve and Final Cut Pro with every cut adjustable, plus CapCut-ready clip packs, because CapCut can’t import a timeline. Caption files come with them." },
  { q: "Do I need n8n?", a: "No. Automations run inside the shell itself. If you already use n8n, it can still start an automation." },
];
