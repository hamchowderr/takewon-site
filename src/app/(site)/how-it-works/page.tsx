import type { Metadata } from "next";
import { Bot, Captions, CheckCircle2, Coins, FolderOpen, FolderSearch, MessageSquareText, Play, RefreshCw, Scissors, ScanFace, Upload, Workflow, Wrench } from "lucide-react";
import { ProductHero, productMetadata } from "@/components/ProductPage";
import { HowFlow } from "@/components/product/HowFlow";
import { HowSteps, type HowStep } from "@/components/product/HowSteps";
import { EarlyAccess } from "@/components/sections/EarlyAccess";
import { FAQ, Faq } from "@/components/sections/Faq";
import { FeatureItems, type FeatureItem } from "@/components/sections/FeatureItems";

const PATH = "/how-it-works";
const LEDE =
  "Upload one recording. takewon files and transcribes it, cuts it at the pauses into clips, reshapes and captions each one, and holds them in Review until someone approves them for every feed.";
const QUESTIONS = ["Where does takewon run?", "Do I need n8n?", "Can I finish a clip in my own editor?"];

const icon = "size-5 stroke-[1.5]";

/** The old way, the way n8n opens its MCP page: the same job again for every recording. */
const BEFORE: FeatureItem[] = [
  { icon: <Scissors className={icon} />, title: "Every clip cut by hand", body: "One recording becomes many exports: a tall cut, a square cut, captions, a thumbnail. The same steps, every time." },
  { icon: <Coins className={icon} />, title: "AI billed on every video", body: "Clipping apps run AI on every video and bill you for it, and editing with an AI assistant spends tokens on every cut." },
  { icon: <FolderSearch className={icon} />, title: "Files everywhere", body: "Clips sit in downloads folders and chat threads, and nobody knows which version was approved." },
];

/** One recording's path, each step with the app's own screen. */
const STEPS: HowStep[] = [
  { id: "in", title: "It comes in", body: "Upload a file, drop it in a watched folder, or connect Zoom, Google Meet or Microsoft Teams once. When a recorded meeting ends, its video lands in your Library by itself.", shot: "library", h: 712, alt: "The Library page, where every upload and everything made from it is kept.", href: "/docs/uploading", cta: "Ways to bring recordings in" },
  { id: "filed", title: "It is transcribed and filed", body: "Each file is transcribed once on your own computer or server and filed in your storage, with its length, picture size and the run that made it.", shot: "files", h: 1203, alt: "The Files page: the folders every team starts with, such as Brand, Clients, Instagram and Source Videos.", href: "/docs/files", cta: "How files are kept" },
  { id: "runs", title: "Your automations run", body: "Every new recording starts the automations set for it. Plain editing steps do the work, so nothing is billed per video, and you can see what each step did.", shot: "runs", h: 644, alt: "The Runs page: every run, newest first, with its file, start time and how long it took.", href: "/docs/runs", cta: "Read a run" },
  { id: "clips", title: "Clips are cut, shaped and captioned", body: "The recording is cut at the pauses into clips, turned tall with the speaker kept in frame, and captioned in your own look.", shot: "captions", h: 1016, alt: "The Captions page: caption styles such as Bold highlight, Karaoke and One word beside an example clip.", href: "/docs/captions", cta: "See caption styles" },
  { id: "out", title: "Someone says yes, then it goes out", body: "Clips wait in Review until someone approves them. Then they go into each platform's folder, onto your calendar, or into your editor.", shot: "calendar", h: 1096, alt: "The Calendar page: what posts when, by month, with posts not yet scheduled beside it.", href: "/docs/review", cta: "How review works" },
];

/** Where the AI comes in: once, to build the automation; never on each video after. */
const ONCE = [
  { icon: <MessageSquareText className="size-4" />, text: "You describe the job" },
  { icon: <Wrench className="size-4" />, text: "The agent picks plain editing steps" },
  { icon: <Workflow className="size-4" />, text: "It builds the automation on a canvas" },
  { icon: <Play className="size-4" />, text: "It tests it on a real recording" },
  { icon: <CheckCircle2 className="size-4" />, text: "You switch it on" },
  { icon: <RefreshCw className="size-4" />, text: "Later, it changes it the same way" },
];
const EVERY = [
  { icon: <Upload className="size-4" />, text: "A video is uploaded" },
  { icon: <Scissors className="size-4" />, text: "Cut at the pauses" },
  { icon: <ScanFace className="size-4" />, text: "Follow the speaker" },
  { icon: <Captions className="size-4" />, text: "Caption video" },
  { icon: <CheckCircle2 className="size-4" />, text: "Wait for a yes" },
  { icon: <FolderOpen className="size-4" />, text: "Save to the platform's folder" },
];

function Chain({ title, tag, items, ai }: { title: string; tag: string; items: { icon: React.ReactNode; text: string }[]; ai?: boolean }) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-[0_0_0_1px_rgba(0,0,0,.04)]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-[1.15rem] text-[var(--ink)]">{title}</h3>
        <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-medium ${ai ? "bg-[var(--accent-soft)] text-[var(--accent-ink)]" : "bg-[#e5f5ee] text-[#1f6b45]"}`}>
          {ai && <Bot className="size-4" aria-hidden="true" />}
          {tag}
        </span>
      </div>
      <ol className="mt-5 flex flex-col">
        {items.map((it, i) => (
          <li key={it.text} className="relative flex items-center gap-3 pb-4 last:pb-0">
            {i < items.length - 1 && <span aria-hidden="true" className="absolute top-8 bottom-0 left-[15px] w-px bg-[var(--panel-2)]" />}
            <span className="relative flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--panel)] text-[var(--accent-ink)]" aria-hidden="true">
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
      <ProductHero href={PATH} title="From a recording to clips for every feed" lede={LEDE} />

      <section data-clip="Flow" id="flow" aria-labelledby="flow-title" className="py-[clamp(32px,5vw,64px)]">
        <div className="wrap">
          <h2 id="flow-title" className="sr-only">Where recordings come from, and where the clips go</h2>
          <HowFlow />
        </div>
      </section>

      <FeatureItems id="before" clip="Before" title="Without takewon, every recording is the same job again" items={BEFORE} tone="var(--panel)" cols={3} />

      <section data-clip="Steps" id="steps" aria-labelledby="steps-title" className="py-[clamp(40px,6vw,80px)]">
        <div className="wrap">
          <h2 id="steps-title" className="max-w-[24ch] text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[1.1] tracking-[-0.03em] text-balance">
            With takewon, you set it up once
          </h2>
          <p className="mt-3 max-w-[60ch] text-[17px] leading-relaxed text-[var(--soft)]">Then every recording takes the same five steps by itself.</p>
          <HowSteps steps={STEPS} />
        </div>
      </section>

      <section data-clip="AI" id="ai" aria-labelledby="ai-title" className="py-[clamp(40px,6vw,80px)]" style={{ background: "var(--panel)" }}>
        <div className="wrap">
          <h2 id="ai-title" className="max-w-[24ch] text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[1.1] tracking-[-0.03em] text-balance">
            AI builds it once. Plain editing runs it.
          </h2>
          <p className="mt-3 max-w-[62ch] text-[17px] leading-relaxed text-pretty text-[var(--soft)]">{FAQ.find((f) => f.q === "Where does the AI come in?")!.a}</p>
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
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
