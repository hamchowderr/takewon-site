import type { Metadata } from "next";
import Link from "next/link";
import { Download } from "lucide-react";
import { siAnthropic, siApple, siBackblaze, siCloudflare, siDigitalocean, siDocker, siGoogle, siLinux, siMinio } from "simple-icons";
import { BrandIcon, FileLogo } from "@/components/brand/Logo";
import { DownloadForYou } from "@/components/install/DownloadForYou";
import { InstallWays } from "@/components/install/InstallWays";
import { ProductHero, ProductMore, productMetadata } from "@/components/ProductPage";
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

/** What to have ready besides the computer, from What you need. */
const READY = [
  {
    title: "A storage bucket",
    body: "Every upload and finished file is kept there.",
    marks: [
      { name: "Cloudflare R2", mark: <BrandIcon icon={siCloudflare} /> },
      { name: "AWS S3", mark: <FileLogo name="aws" /> },
      { name: "DigitalOcean Spaces", mark: <BrandIcon icon={siDigitalocean} /> },
      { name: "Backblaze B2", mark: <BrandIcon icon={siBackblaze} /> },
      { name: "MinIO", mark: <BrandIcon icon={siMinio} /> },
    ],
  },
  {
    title: "A key for the agent's model",
    body: "Anthropic by default, or OpenAI or Google. Plain editing steps use no AI.",
    marks: [
      { name: "Anthropic", mark: <BrandIcon icon={siAnthropic} /> },
      { name: "OpenAI", mark: <FileLogo name="chatgpt" /> },
      { name: "Google", mark: <BrandIcon icon={siGoogle} /> },
    ],
  },
  {
    title: "A domain",
    body: "On Cloudflare, so the app can make a free tunnel, or web addresses of your own.",
    marks: [{ name: "Cloudflare", mark: <BrandIcon icon={siCloudflare} /> }],
  },
  {
    title: "Docker",
    body: "The app checks for it and says how to fix what falls short.",
    marks: [{ name: "Docker", mark: <BrandIcon icon={siDocker} /> }],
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
          <>
            <DownloadForYou files={release?.files ?? null} />
            <Link className="btn" href="/docs/self-hosting/install">
              Read the Install Guide
            </Link>
          </>
        }
      />

      <section id="download" data-clip="Download" className="fp-own scroll-mt-24" aria-labelledby="download-title">
        <div className="wrap">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <h2 id="download-title" className="pp-h2 m-0">
              Download the desktop app
            </h2>
            <p className="m-0 text-[15px] text-[var(--soft)]">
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
          <ul className="m-0 grid list-none gap-3 rounded-[24px] bg-[var(--panel)] p-3 md:grid-cols-3" aria-label="Downloads">
            {SYSTEMS.map((s) => (
              <li key={s.os} className="flex flex-col gap-5 rounded-2xl bg-white p-5 sm:p-6">
                <span className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-[var(--panel)] text-[var(--ink)] [&_img]:size-7 [&_svg]:size-7" aria-hidden="true">
                    {s.mark}
                  </span>
                  <span className="flex flex-col">
                    <span className="font-[family-name:var(--display)] text-[20px] font-bold tracking-[-0.02em] text-[var(--ink)]">{s.name}</span>
                    <span className="text-[14px] text-[var(--soft)]">Needs {s.needs}</span>
                  </span>
                </span>
                <ul className="m-0 mt-auto grid list-none gap-1.5 p-0" aria-label={`${s.name} downloads`}>
                  {(release?.files.filter((f) => f.os === s.os) ?? [{ label: "Every installer", href: RELEASES_URL, file: "" }]).map((f) => (
                    <li key={f.label}>
                      <a
                        className="flex min-h-11 items-center justify-between gap-3 rounded-xl no-underline bg-[var(--panel)] px-4 text-[15px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--accent-ink)]"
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
          <p className="mt-4 text-[15px] text-[var(--soft)]">
            After the first install, the app keeps itself up to date. The free Community edition needs no account with us and no licence key.
          </p>
        </div>
      </section>

      <section data-clip="Ways" className="fp-own" aria-labelledby="ways-title">
        <div className="wrap">
          <h2 id="ways-title" className="pp-h2 mb-8">
            Three ways to install
          </h2>
          <InstallWays />
        </div>
      </section>

      <section data-clip="Needs" className="fp-own" aria-labelledby="needs-title">
        <div className="wrap grid gap-10 lg:grid-cols-[6fr_5fr] lg:gap-16">
          <div>
            <h2 id="needs-title" className="pp-h2 mb-3">
              What it needs
            </h2>
            <p className="mb-6 text-[17px] text-[var(--soft)]">The same for your own computer or a server. Nothing else should run on it.</p>
            <table className="w-full border-collapse text-left text-[16px] [font-variant-numeric:tabular-nums]" aria-label="The computer it needs">
              <thead>
                <tr className="text-[14px] text-[var(--soft)]">
                  <th scope="col" className="pb-3 font-semibold">
                    <span className="sr-only">Part</span>
                  </th>
                  <th scope="col" className="pb-3 font-semibold">
                    Smallest
                  </th>
                  <th scope="col" className="pb-3 font-semibold">
                    For a team
                  </th>
                </tr>
              </thead>
              <tbody>
                {MACHINE.map((row) => (
                  <tr key={row.part} className="[&>*]:bg-[var(--panel)] [&>*]:py-4 [&>*:first-child]:rounded-l-2xl [&>*:first-child]:pl-5 [&>*:last-child]:rounded-r-2xl [&>*:last-child]:pr-5 [&>*]:border-y-[6px] [&>*]:border-white">
                    <th scope="row" className="font-semibold text-[var(--ink)]">
                      {row.part}
                    </th>
                    <td className="text-[var(--ink)]">{row.smallest}</td>
                    <td className="text-[var(--ink)]">{row.team}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-[15px] text-[var(--soft)]">
              Everything is listed in{" "}
              <Link className="underline underline-offset-4" href="/docs/self-hosting/requirements">
                What you need
              </Link>
              .
            </p>
          </div>
          <div>
            <h3 className="mb-5 text-[19px] font-semibold text-[var(--ink)] lg:mt-3">Have these ready</h3>
            <ul className="m-0 grid list-none gap-6 p-0">
              {READY.map((r) => (
                <li key={r.title} className="grid gap-1.5">
                  <span className="text-[16px] font-semibold text-[var(--ink)]">{r.title}</span>
                  <span className="text-[15px] leading-[1.5] text-[var(--soft)]">{r.body}</span>
                  <span className="mt-1 flex flex-wrap items-center gap-4">
                    {r.marks.map((m) => (
                      <span key={m.name} role="img" aria-label={m.name} title={m.name} className="flex size-6 items-center justify-center [&_img]:h-6 [&_img]:w-auto [&_svg]:size-6">
                        {m.mark}
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section data-clip="Editions" className="uc-without" aria-labelledby="pp-editions-title">
        <div className="wrap">
          <h2 id="pp-editions-title">Free to run, with Business for teams</h2>
          <p>
            takewon is source-available. The free Community edition runs every editing step, automations, webhooks and the agent, for one person per
            team. Business adds team members, more than one team, approvals and client review.
          </p>
          <div className="uc-ctas">
            <Link className="btn" href="/pricing">
              Compare Editions
            </Link>
          </div>
        </div>
      </section>

      <Faq items={FAQ.filter((f) => QUESTIONS.includes(f.q))} />
      <ProductMore href={PATH} />
      <EarlyAccess />
    </>
  );
}
