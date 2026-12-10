import type { Metadata } from "next";
import Link from "next/link";
import { Container, Download, Globe, HardDrive, KeyRound, Server } from "lucide-react";
import { siAnthropic, siApple, siBackblaze, siCloudflare, siDigitalocean, siDocker, siGooglegemini, siLinux, siMinio, siNeon, siNetlify, siOpenrouter, siVercel } from "simple-icons";
import { BrandIcon, FileLogo } from "@/components/brand/Logo";
import { InstallWays } from "@/components/install/InstallWays";
import { DockerCheck, DomainRow, LogoPills, MachineTiles } from "@/components/install/InstallNeeds";
import { Editions } from "@/components/install/Editions";
import { NeedsTabs, type Need } from "@/components/install/NeedsTabs";
import { ProductHero, productMetadata } from "@/components/ProductPage";
import { EarlyAccess } from "@/components/sections/EarlyAccess";
import { FAQ, Faq } from "@/components/sections/Faq";
import { MACHINE } from "@/lib/docs";
import { RELEASES_URL, latestRelease, type Os } from "@/lib/releases";

const PATH = "/install";
const LEDE =
  "The desktop app sets takewon up on your Mac, Windows or Linux computer and keeps it running. Runs on your own computer, or on a server you own. The machine running it must be on for automations to run.";
const QUESTIONS = ["Where does takewon run?", "Can I read and change the code?", "What do I pay for?"];

/** Each computer the desktop app installs on, with what it needs first. */
const SYSTEMS: { os: Os; name: string; mark: React.ReactNode; needs: string }[] = [
  { os: "mac", name: "macOS", mark: <BrandIcon icon={siApple} mono />, needs: "Docker Desktop with 8 GB of memory or more" },
  { os: "windows", name: "Windows 10 or 11", mark: <FileLogo name="windows" size={28} />, needs: "WSL 2 and Docker Desktop" },
  { os: "linux", name: "Linux", mark: <BrandIcon icon={siLinux} mono />, needs: "Docker Engine with the Compose plugin" },
];

const STORAGE = [
  { name: "Cloudflare R2", mark: <BrandIcon icon={siCloudflare} /> },
  { name: "AWS S3", mark: <FileLogo name="aws" /> },
  { name: "DigitalOcean Spaces", mark: <BrandIcon icon={siDigitalocean} /> },
  { name: "Backblaze B2", mark: <BrandIcon icon={siBackblaze} /> },
  { name: "MinIO", mark: <BrandIcon icon={siMinio} /> },
];
/** The model providers the agent calls directly, and the gateways that reach them with one key. */
const MODELS = [
  { name: "Anthropic", mark: <BrandIcon icon={siAnthropic} /> },
  { name: "OpenAI", mark: <FileLogo name="chatgpt" /> },
  { name: "Google Gemini", mark: <BrandIcon icon={siGooglegemini} /> },
  { name: "OpenRouter", mark: <BrandIcon icon={siOpenrouter} /> },
  { name: "Vercel AI Gateway", mark: <BrandIcon icon={siVercel} /> },
  { name: "Netlify AI Gateway", mark: <BrandIcon icon={siNetlify} /> },
  { name: "Neon AI Gateway", mark: <BrandIcon icon={siNeon} /> },
];

/** The computers people run it on. */
const KINDS = [
  { name: "Mac mini", mark: <BrandIcon icon={siApple} mono /> },
  { name: "Windows PC", mark: <FileLogo name="windows" /> },
  { name: "Linux PC", mark: <BrandIcon icon={siLinux} mono /> },
  { name: "A server you rent", mark: <Server className="size-5 text-[var(--accent)]" aria-hidden="true" /> },
];

/** What it needs, from What you need: the computer, then what to have ready. */
const NEEDS: Need[] = [
  {
    name: "A computer that stays on",
    description: "A Mac mini on a shelf, a PC that stays on, or a server you rent. The smallest size runs it for one person; the larger size is for a team.",
    href: "/docs/self-hosting/requirements",
    cta: "Everything it needs",
    icon: <Server />,
    scene: <MachineTiles machine={MACHINE} kinds={KINDS} />,
  },
  {
    name: "Docker",
    description: "The app checks for it and says how to fix what falls short.",
    href: "/docs/self-hosting/install",
    cta: "How the app installs",
    icon: <Container />,
    scene: <DockerCheck mark={<BrandIcon icon={siDocker} />} />,
  },
  {
    name: "A storage bucket",
    description: "Every upload and finished file is kept there.",
    href: "/docs/self-hosting/requirements",
    cta: "Storage that works",
    icon: <HardDrive />,
    scene: <LogoPills label="Storage that works" marks={STORAGE} />,
  },
  {
    name: "A key for the agent's model",
    description: "Anthropic by default, or OpenAI or Google. One key from a gateway such as OpenRouter reaches them all. Plain editing steps use no AI.",
    href: "/docs/self-hosting/requirements",
    cta: "Models that work",
    icon: <KeyRound />,
    scene: <LogoPills label="Models that work" marks={MODELS} wide />,
  },
  {
    name: "A domain",
    description: "On Cloudflare, so the app can make a free tunnel, or web addresses of your own.",
    href: "/docs/self-hosting/requirements",
    cta: "Set up a domain",
    icon: <Globe />,
    scene: <DomainRow mark={<BrandIcon icon={siCloudflare} />} />,
  },
];

function released(date: string) {
  const d = new Date(date);
  return Number.isNaN(d.getTime()) ? null : d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}

export const metadata: Metadata = productMetadata("Install on your computer", LEDE, PATH);

export default async function InstallProductPage() {
  const release = await latestRelease();
  const on = release && released(release.date);
  return (
    <>
      <ProductHero
        href={PATH}
        title="Install takewon"
        lede={LEDE}
        ctas={
          <Link className="btn dark" href="/docs/self-hosting/install">
            Read the Install Guide
          </Link>
        }
      />

      <section id="download" data-clip="Download" className="fp-own scroll-mt-24" aria-labelledby="download-title">
        <div className="wrap">
          <div className="mb-10 text-center">
            <h2 id="download-title" className="pp-h2 m-0">
              Download the desktop app
            </h2>
            <p className="mt-3 mb-0 text-[15px] text-[var(--soft)]">
              {release ? (
                <>
                  Version {release.version}
                  {on && <> &middot; {on}</>} &middot; <a className="underline underline-offset-4" href={RELEASES_URL}>All releases</a>
                </>
              ) : (
                <a className="underline underline-offset-4" href={RELEASES_URL}>
                  Every version on GitHub
                </a>
              )}
            </p>
          </div>
          <ul className="m-0 mx-auto grid max-w-[1040px] list-none rounded-2xl bg-white px-5 py-1 shadow-[0_0_0_1px_rgba(11,11,18,.06),0_1px_2px_rgba(11,11,18,.04),0_16px_40px_-16px_rgba(11,11,18,.16)] sm:px-7" aria-label="Downloads">
            {SYSTEMS.map((s, i) => (
              <li key={s.os} className={`flex flex-col gap-4 py-5 md:flex-row md:items-center md:justify-between md:gap-8 ${i ? "border-t border-[var(--line)]" : ""}`}>
                <span className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-[var(--panel)] text-[var(--ink)] [&_img]:size-7 [&_svg]:size-7" aria-hidden="true">
                    {s.mark}
                  </span>
                  <span className="flex flex-col">
                    <span className="font-[family-name:var(--display)] text-[20px] font-bold tracking-[-0.02em] text-[var(--ink)]">{s.name}</span>
                    <span className="text-[14px] text-[var(--soft)]">Needs {s.needs}</span>
                  </span>
                </span>
                <ul className="m-0 flex list-none flex-wrap gap-2 p-0 md:justify-end" aria-label={`${s.name} downloads`}>
                  {(release?.files.filter((f) => f.os === s.os) ?? [{ label: "Every installer", href: RELEASES_URL, file: "" }]).map((f) => (
                    <li key={f.label}>
                      <a
                        className="flex min-h-11 items-center gap-2.5 rounded-full no-underline bg-[var(--panel)] px-4 text-[15px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--accent-ink)]"
                        href={f.href}
                      >
                        {f.label}
                        <Download size={16} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-center text-[15px] text-[var(--soft)]">
            After the first install, the app keeps itself up to date. The free Community edition needs no account with us and no licence key.
          </p>
        </div>
      </section>

      <section data-clip="Ways" className="fp-own" aria-labelledby="ways-title">
        <div className="wrap">
          <h2 id="ways-title" className="pp-h2 mb-10 text-center">
            Three ways to install
          </h2>
          <InstallWays />
        </div>
      </section>

      <section id="needs" data-clip="Needs" className="fp-own" aria-labelledby="needs-title">
        <div className="wrap">
          <h2 id="needs-title" className="pp-h2 m-0 text-center">
            What it needs
          </h2>
          <p className="mx-auto mt-3 max-w-[60ch] text-center text-[17px] leading-relaxed text-pretty text-[var(--soft)]">
            The same for your own computer or a server. Nothing else should run on it.
          </p>
          <NeedsTabs items={NEEDS} />
        </div>
      </section>

      <section data-clip="Editions" id="editions" aria-labelledby="editions-title" className="py-[clamp(40px,6vw,80px)]">
        <div className="wrap">
          <h2 id="editions-title" className="mx-auto max-w-[24ch] text-center text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[1.1] tracking-[-0.03em] text-balance">
            Two editions, one app
          </h2>
          <p className="mx-auto mt-3 max-w-[60ch] text-center text-[17px] leading-relaxed text-pretty text-[var(--soft)]">takewon is source-available. Community is free; Business adds what a team needs. Both run on your own machine.</p>
          <Editions />
        </div>
      </section>

      <Faq items={FAQ.filter((f) => QUESTIONS.includes(f.q))} />
      <EarlyAccess />
    </>
  );
}
