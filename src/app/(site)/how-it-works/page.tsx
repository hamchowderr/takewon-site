import type { Metadata } from "next";
import {
  Bot,
  Captions,
  CheckCircle2,
  FolderOpen,
  MessageSquareText,
  Play,
  RefreshCw,
  Scissors,
  ScanFace,
  Upload,
  Workflow,
  Wrench,
} from "lucide-react";
import { ProductHero, productMetadata } from "@/components/ProductPage";
import { HowFlow } from "@/components/product/HowFlow";
import { FeatureTabs, type FeatureTab } from "@/components/product/FeatureTabs";
import { HowGaps } from "@/components/product/AiGaps";
import { AROUND_TILES } from "@/components/sections/AroundTheClip";
import { FEATURE_ROWS } from "@/components/sections/Features";
import { EarlyAccess } from "@/components/sections/EarlyAccess";
import { FAQ, Faq } from "@/components/sections/Faq";

const PATH = "/how-it-works";
const LEDE =
  "Upload one recording. takewon files and transcribes it, cuts it at the pauses into clips, reshapes and captions each one, and holds them in Review until someone approves them for every feed.";
const QUESTIONS = [
  "Where does takewon run?",
  "Do I need n8n?",
  "Can I finish a clip in my own editor?",
];

/** The app's own screen recordings, by name, with what each one shows. */
const ALT = new Map(
  [...FEATURE_ROWS, ...AROUND_TILES].map((r) => [r.video, r.alt]),
);
const rec = (name: string) => ({ video: name, label: ALT.get(name)! });

/** One recording's path, each step with the app's own recording of it. */
const STEPS: FeatureTab[] = [
  {
    name: "It comes in",
    description:
      "Upload a file, drop it in a watched folder, or connect Zoom, Google Meet or Microsoft Teams once. When a recorded meeting ends, its video lands in your Library by itself.",
    href: "/docs/uploading",
    cta: "Ways to bring recordings in",
    media: rec("zoom"),
  },
  {
    name: "It is transcribed and filed",
    description:
      "Each file is transcribed once on your own computer or server and filed in your storage, with its length, picture size and the run that made it.",
    href: "/docs/files",
    cta: "How files are kept",
    media: rec("files"),
  },
  {
    name: "Your automations run",
    description:
      "Every new recording starts the automations set for it. Plain editing steps do the work, so nothing is billed per video, and you can see what each step did.",
    href: "/docs/runs",
    cta: "Read a run",
    media: rec("runs"),
  },
  {
    name: "Clips are cut, shaped and captioned",
    description:
      "The recording is cut at the pauses into clips, turned tall with the speaker kept in frame, and captioned in your own look.",
    href: "/docs/captions",
    cta: "See caption styles",
    media: rec("follow"),
  },
  {
    name: "Someone says yes, then it's ready to post",
    description:
      "Clips wait in Review until someone approves them. Then they go into each platform's folder, onto your calendar, or into your editor. takewon doesn't post for you yet: you post them yourself.",
    href: "/docs/review",
    cta: "How review works",
    media: rec("review"),
  },
];

/** Where the AI comes in: once, to build the automation; never on each video after. */
const ONCE = [
  {
    icon: <MessageSquareText className="size-4" />,
    text: "You describe the job",
  },
  {
    icon: <Wrench className="size-4" />,
    text: "The agent picks plain editing steps",
  },
  {
    icon: <Workflow className="size-4" />,
    text: "It builds the automation on a canvas",
  },
  {
    icon: <Play className="size-4" />,
    text: "It tests it on a real recording",
  },
  { icon: <CheckCircle2 className="size-4" />, text: "You switch it on" },
  {
    icon: <RefreshCw className="size-4" />,
    text: "Later, it changes it the same way",
  },
];
const EVERY = [
  { icon: <Upload className="size-4" />, text: "A video is uploaded" },
  { icon: <Scissors className="size-4" />, text: "Cut at the pauses" },
  { icon: <ScanFace className="size-4" />, text: "Follow the speaker" },
  { icon: <Captions className="size-4" />, text: "Caption video" },
  { icon: <CheckCircle2 className="size-4" />, text: "Wait for a yes" },
  {
    icon: <FolderOpen className="size-4" />,
    text: "Save to the platform's folder",
  },
];

function Chain({
  title,
  tag,
  items,
  ai,
}: {
  title: string;
  tag: string;
  items: { icon: React.ReactNode; text: string }[];
  ai?: boolean;
}) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-[0_0_0_1px_rgba(0,0,0,.04)]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-[1.15rem] text-[var(--ink)]">
          {title}
        </h3>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-medium ${ai ? "bg-[var(--accent-soft)] text-[var(--accent-ink)]" : "bg-[#e5f5ee] text-[#1f6b45]"}`}
        >
          {ai && <Bot className="size-4" aria-hidden="true" />}
          {tag}
        </span>
      </div>
      <ol className="mt-5 flex flex-col">
        {items.map((it, i) => (
          <li
            key={it.text}
            className="relative flex items-center gap-3 pb-4 last:pb-0"
          >
            {i < items.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute top-8 bottom-0 left-[15px] w-px bg-[var(--panel-2)]"
              />
            )}
            <span
              className="relative flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--panel)] text-[var(--accent-ink)]"
              aria-hidden="true"
            >
              {it.icon}
            </span>
            <span className="text-[15px] text-[var(--ink)]">{it.text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export const metadata: Metadata = productMetadata("How It Works", LEDE, PATH);

export default function HowItWorksPage() {
  return (
    <>
      <ProductHero
        href={PATH}
        title="From a recording to clips for every feed"
        lede={LEDE}
      />

      <section
        data-clip="Flow"
        id="flow"
        aria-labelledby="flow-title"
        className="py-[clamp(32px,5vw,64px)]"
      >
        <div className="wrap">
          <h2 id="flow-title" className="sr-only">
            Where recordings come from, and where the clips go
          </h2>
          <HowFlow />
        </div>
      </section>

      <section
        id="before"
        data-clip="Before"
        aria-labelledby="before-title"
        className="py-[clamp(48px,7vw,96px)]"
        style={{ background: "var(--panel)" }}
      >
        <div className="wrap">
          <h2
            id="before-title"
            className="mx-auto max-w-[24ch] text-center text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[1.1] tracking-[-0.03em] text-balance"
          >
            Without takewon, every recording is the same job again
          </h2>
          <HowGaps />
        </div>
      </section>

      <FeatureTabs
        id="steps"
        clip="Steps"
        title="With takewon, you set it up once"
        lede="Then every recording takes the same five steps by itself."
        items={STEPS}
        numbered
      />

      <section
        data-clip="AI"
        id="ai"
        aria-labelledby="ai-title"
        className="py-[clamp(40px,6vw,80px)]"
        style={{ background: "var(--panel)" }}
      >
        <div className="wrap">
          <h2
            id="ai-title"
            className="mx-auto max-w-[24ch] text-center text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[1.1] tracking-[-0.03em] text-balance"
          >
            AI builds it once. Plain editing runs it.
          </h2>
          <p className="mx-auto mt-3 max-w-[62ch] text-center text-[17px] leading-relaxed text-pretty text-[var(--soft)]">
            {FAQ.find((f) => f.q === "Where does the AI come in?")!.a}
          </p>
          <div className="mx-auto mt-10 grid max-w-[1040px] gap-4 lg:grid-cols-2">
            <Chain title="Once, with the agent" tag="Uses AI" items={ONCE} ai />
            <Chain title="Every video after" tag="No AI" items={EVERY} />
          </div>
        </div>
      </section>

      <Faq items={FAQ.filter((f) => QUESTIONS.includes(f.q))} />
      <EarlyAccess />
    </>
  );
}
