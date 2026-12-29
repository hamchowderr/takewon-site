import type { Metadata } from "next";
import {
  BellRing,
  Blocks,
  Briefcase,
  Captions,
  CalendarClock,
  Clapperboard,
  Code,
  Compass,
  FileStack,
  FolderTree,
  HardDrive,
  KeyRound,
  LayoutTemplate,
  MessagesSquare,
  Palette,
  Search,
  Server,
  ShieldCheck,
  Timer,
  Video,
  Zap,
} from "lucide-react";
import { ProductHero, productMetadata } from "@/components/ProductPage";
import { FeatureTabs, type FeatureTab } from "@/components/product/FeatureTabs";
import {
  ClientPortal,
  FilesAndVersions,
  Teams,
  TourCard,
} from "@/components/product/FeatureScenes";
import { MovingIcon } from "@/components/MovingIcon";
import { AROUND_TILES } from "@/components/sections/AroundTheClip";
import { FEATURE_ROWS } from "@/components/sections/Features";
import UsersGroupIcon from "@/components/itshover/users-group-icon";
import { EarlyAccess } from "@/components/sections/EarlyAccess";
import {
  FeatureItems,
  type FeatureItem,
} from "@/components/sections/FeatureItems";
import { BrandIcon, FileLogo } from "@/components/brand/Logo";
import {
  DiscordMark,
  SlackMark,
  TeamsMark,
  TelegramMark,
} from "@/components/brand/AppLogos";
import {
  siAnthropic,
  siApple,
  siBackblaze,
  siCloudflare,
  siDigitalocean,
  siGithub,
  siGoogle,
  siHetzner,
  siHostinger,
  siMinio,
  siOpenrouter,
} from "simple-icons";
import { Check, Clock, Undo2 } from "lucide-react";

const PATH = "/features";
const LEDE =
  "Ready-made automations cut, resize, caption and join your recordings the same way every time, with no AI spent on each video unless a step picks or writes, like Best Moments. You can watch every step, and nothing goes out until someone approves it.";

/** The app's own screen recordings, by name, with what each one shows. */
const ALT = new Map(
  [...FEATURE_ROWS, ...AROUND_TILES].map((r) => [r.video, r.alt]),
);
const rec = (name: string) => ({ video: name, label: ALT.get(name)! });

const BUILD: FeatureTab[] = [
  {
    name: "Start from a ready-made automation",
    description:
      "Pick one for clips, captions, transcripts or audio and switch it on. Every step sits on a canvas you can read and change.",
    href: "/docs/automations",
    cta: "How automations work",
    icon: <LayoutTemplate />,
    media: rec("templates"),
  },
  {
    name: "Every step, tried by hand",
    description:
      "Try any step on one file first. When none fits, describe it and the agent writes a new one for your team.",
    href: "/docs/steps-and-jobs",
    cta: "See the steps",
    icon: <Blocks />,
    media: rec("steps"),
  },
  {
    name: "Captions in your look",
    description:
      "Pick a caption style, or one per shape, and every caption step uses it unless told otherwise.",
    href: "/docs/captions",
    cta: "See caption styles",
    icon: <Captions />,
    media: {
      image: "/docs/captions.webp",
      alt: "The Captions page: caption styles such as Bold highlight, Karaoke and One word beside an example clip.",
      width: 1600,
      height: 1016,
    },
  },
  {
    name: "Your brand, set once",
    description:
      "Logo, colour, font and music are saved once and used by every step that needs them. Start from your website.",
    href: "/docs/style-setup",
    cta: "Set up your style",
    icon: <Palette />,
    media: rec("brand"),
  },
];

const RUN: FeatureTab[] = [
  {
    name: "Every new recording runs by itself",
    description:
      "A run starts when a file is uploaded, lands in a watched folder, a schedule comes round or another tool calls it.",
    href: "/docs/triggers",
    cta: "What starts a run",
    icon: <Zap />,
    media: rec("runs"),
  },
  {
    name: "Meeting recordings come in",
    description:
      "Connect once. When a recorded meeting ends, its video lands in your Library and starts its automation.",
    href: "/docs/meeting-recordings",
    cta: "Connect a meeting app",
    icon: <Video />,
    media: rec("zoom"),
  },
  {
    name: "Alerts where your team is",
    description:
      "Choose what you hear about and where: the inbox, email, Slack, Discord or Telegram.",
    href: "/docs/notifications",
    cta: "Set up alerts",
    icon: <BellRing />,
    media: rec("alerts"),
  },
  {
    name: "On a schedule, in your time zone",
    description:
      "Run it every morning or every Friday at 9, and see what posts when on one calendar.",
    href: "/docs/calendar",
    cta: "Open the calendar guide",
    icon: <CalendarClock />,
    media: rec("schedule"),
  },
];

const DELIVER: FeatureTab[] = [
  {
    name: "Filed in your own storage",
    description:
      "Every team starts with the same folders, and clips made for a platform go in that platform's folder.",
    href: "/docs/files",
    cta: "See the folders",
    icon: <FolderTree />,
    media: rec("files"),
  },
  {
    name: "Nothing goes out until someone says yes",
    description:
      "The run pauses, the right people get an alert, and they comment on the exact moment and approve or send it back.",
    href: "/docs/review",
    cta: "How review works",
    icon: <ShieldCheck />,
    media: rec("review"),
  },
  {
    name: "Find any moment by what was said",
    description:
      "Every upload is transcribed once, so you can search the words and jump to the moment.",
    href: "/docs/library",
    cta: "Search your library",
    icon: <Search />,
    media: rec("library"),
  },
  {
    name: "Finish it in your editor",
    description:
      "Anything that still needs a person opens in your editing app with every cut adjustable.",
    href: "/docs/runs",
    cta: "See a finished run",
    icon: <Clapperboard />,
    media: rec("editors"),
  },
];

const CHAT_APPS = [
  { name: "Slack", mark: <SlackMark /> },
  { name: "Discord", mark: <DiscordMark /> },
  { name: "Microsoft Teams", mark: <TeamsMark /> },
  { name: "Telegram", mark: <TelegramMark /> },
];

const icon = "size-5 stroke-[1.5]";

const ALSO: FeatureItem[] = [
  {
    icon: <MessagesSquare className={icon} />,
    title: "The agent in your team chat",
    body: "Tag it in Slack, Discord, Teams or Telegram and it answers there. Approve or send back clips right from the alert.",
    extra: <LogoRow marks={CHAT_APPS} />,
  },
  {
    icon: <Briefcase className={icon} />,
    title: "Clients and a client portal",
    body: "Group work by client, and give each client one link to review and approve their own.",
    extra: <ClientPortal />,
  },
  {
    icon: <FileStack className={icon} />,
    title: "Big files and versions",
    body: "Upload files over 5 GB in parts, and compare two versions of a review clip side by side.",
    extra: <FilesAndVersions />,
  },
  {
    icon: <Compass className={icon} />,
    title: "Guided tours",
    body: "New teammates get a short tour of each page the first time they open it.",
    extra: <TourCard />,
  },
];

/** A row of named logos under an item, each in the company's own published mark. */
function LogoRow({
  marks,
}: {
  marks: { name: string; mark: React.ReactNode }[];
}) {
  return (
    <span className="flex flex-wrap items-center gap-4">
      {marks.map((m) => (
        <span
          key={m.name}
          role="img"
          aria-label={m.name}
          title={m.name}
          className="flex size-6 items-center justify-center [&_svg]:size-6 [&_img]:h-6 [&_img]:w-auto"
        >
          {m.mark}
        </span>
      ))}
    </span>
  );
}

/** Small chips showing what a reviewer sees: approve, send back, and the time limit. */
function ApprovalChips() {
  const chip =
    "inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[13px] font-medium text-[var(--ink)]";
  return (
    <span className="flex flex-wrap items-center gap-2">
      <span className={chip}>
        <Check className="size-4 text-[var(--accent)]" aria-hidden="true" />
        Approve
      </span>
      <span className={chip}>
        <Undo2 className="size-4 text-[var(--accent)]" aria-hidden="true" />
        Send Back
      </span>
      <span className={chip}>
        <Clock className="size-4 text-[var(--accent)]" aria-hidden="true" />
        Time Limit
      </span>
    </span>
  );
}

/** Yours to keep: the facts n8n puts under Govern, said for takewon. */
const OWN: FeatureItem[] = [
  {
    icon: <Server className={icon} />,
    title: "Runs where you choose",
    body: "On your own computer, or on a server you own. The machine running it must be on for automations to run.",
    extra: (
      <LogoRow
        marks={[
          { name: "Mac", mark: <BrandIcon icon={siApple} mono /> },
          { name: "Windows", mark: <FileLogo name="windows" /> },
          { name: "Hostinger", mark: <BrandIcon icon={siHostinger} /> },
          { name: "Hetzner", mark: <BrandIcon icon={siHetzner} /> },
        ]}
      />
    ),
  },
  {
    icon: <HardDrive className={icon} />,
    title: "Your own storage",
    body: "Every upload and every finished file is filed in your bucket: Cloudflare R2, AWS S3, DigitalOcean Spaces, Backblaze B2 or MinIO.",
    extra: (
      <LogoRow
        marks={[
          { name: "Cloudflare R2", mark: <BrandIcon icon={siCloudflare} /> },
          { name: "AWS S3", mark: <FileLogo name="aws" /> },
          {
            name: "DigitalOcean Spaces",
            mark: <BrandIcon icon={siDigitalocean} />,
          },
          { name: "Backblaze B2", mark: <BrandIcon icon={siBackblaze} /> },
          { name: "MinIO", mark: <BrandIcon icon={siMinio} /> },
        ]}
      />
    ),
  },
  {
    icon: <Code className={icon} />,
    title: "Source-available",
    body: "Anyone can read the code, and an owned copy can be changed and run for your own business.",
    extra: (
      <LogoRow
        marks={[{ name: "GitHub", mark: <BrandIcon icon={siGithub} mono /> }]}
      />
    ),
  },
  {
    icon: <KeyRound className={icon} />,
    title: "Your own AI model",
    body: "Use a key from Anthropic, OpenAI or Google, or one gateway key such as OpenRouter. On a copy you run yourself, you can sign in with your ChatGPT plan instead. Plain editing steps use no AI at all.",
    extra: (
      <LogoRow
        marks={[
          { name: "Anthropic", mark: <BrandIcon icon={siAnthropic} /> },
          { name: "ChatGPT", mark: <FileLogo name="chatgpt" /> },
          { name: "Google", mark: <BrandIcon icon={siGoogle} /> },
          { name: "OpenRouter", mark: <BrandIcon icon={siOpenrouter} /> },
        ]}
      />
    ),
  },
  {
    icon: (
      <MovingIcon
        icon={UsersGroupIcon}
        size={20}
        strokeWidth={1.5}
        trigger="[data-feature-item]"
        inView
      />
    ),
    title: "Team members and teams",
    body: "With the licence key, invite as many people as you like and run more than one team.",
    extra: <Teams />,
  },
  {
    icon: <Timer className={icon} />,
    title: "Approvals with a time limit",
    body: "Ask named teammates to approve a step, and decide what happens if nobody answers in time.",
    extra: <ApprovalChips />,
  },
];

export const metadata: Metadata = productMetadata("Features", LEDE, PATH);

export default function FeaturesPage() {
  return (
    <>
      <ProductHero
        href={PATH}
        title="Build it once. Every recording runs by itself."
        lede={LEDE}
      />
      <FeatureTabs
        id="build"
        clip="Build"
        title="Build an automation once"
        lede="Start from a ready-made one, or describe what you need and the agent builds it."
        items={BUILD}
      />
      <FeatureTabs
        id="run"
        clip="Run"
        title="It runs while you work"
        lede="Every new recording starts the automations set for it, and you can see what each step did."
        items={RUN}
        tone="var(--panel)"
      />
      <FeatureTabs
        id="deliver"
        clip="Deliver"
        title="Approve it, then send it out"
        lede="Clips wait for a yes, are filed in your storage, and go into your editor or onto your calendar."
        items={DELIVER}
      />
      <FeatureItems
        id="own"
        clip="Own"
        title="Yours to run and keep"
        items={OWN}
        tone="#edf2fb"
        cols={3}
        center
      />
      <FeatureItems
        id="also"
        clip="Also"
        title="Also in takewon"
        items={ALSO}
        cols={2}
        center
      />
      <EarlyAccess />
    </>
  );
}
