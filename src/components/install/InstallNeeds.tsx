import { Check, Cpu, Globe, HardDrive, MemoryStick } from "lucide-react";
import type { ReactNode } from "react";

const row = "flex w-full items-center gap-3 rounded-xl bg-white px-3.5 py-2.5 text-[14px] shadow-[0_0_0_1px_rgba(0,0,0,.05),0_2px_6px_rgba(0,0,0,.05)]";

const PART_ICONS: Record<string, ReactNode> = {
  Processor: <Cpu className="size-5" aria-hidden="true" />,
  Memory: <MemoryStick className="size-5" aria-hidden="true" />,
  Disk: <HardDrive className="size-5" aria-hidden="true" />,
};

/** The computer it needs: one tile per part, the smallest size large and the size for a team under it. */
export function MachineTiles({
  machine,
  kinds,
}: {
  machine: { part: string; smallest: string; team: string }[];
  kinds?: { name: string; mark: ReactNode }[];
}) {
  return (
    <div className="flex w-full max-w-[620px] flex-col items-center gap-3">
    {kinds && <LogoPills label="Computers it runs on" marks={kinds} wide />}
    <ul aria-label="The computer it needs" className="grid w-full gap-2.5 sm:grid-cols-3">
      {machine.map((m) => (
        <li key={m.part} className={`${row} flex-col items-start gap-2 py-3.5`}>
          <span className="flex items-center gap-2 text-[13px] font-medium text-[var(--soft)]">
            <span className="text-[var(--accent)]">{PART_ICONS[m.part]}</span>
            {m.part}
          </span>
          <span className="font-display text-[clamp(1rem,1.6vw,1.2rem)] leading-tight text-[var(--ink)]">{m.smallest}</span>
          <span className="text-[13px] text-[var(--soft)]">For a team: {m.team}</span>
        </li>
      ))}
    </ul>
    </div>
  );
}

/** Logos as named pills: the services that work, each in its own published mark. */
export function LogoPills({ label, marks, wide }: { label: string; marks: { name: string; mark: ReactNode }[]; wide?: boolean }) {
  return (
    <ul aria-label={label} className={`flex w-full flex-wrap justify-center gap-2 ${wide ? "max-w-[620px]" : "max-w-[400px]"}`}>
      {marks.map((m) => (
        <li key={m.name} className={`${row.replace("w-full ", "")} gap-2 py-2 [&_img]:size-5 [&_svg]:size-5`}>
          <span role="img" aria-label={m.name} className="flex">
            {m.mark}
          </span>
          <span className="text-[var(--ink)]" aria-hidden="true">
            {m.name}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** The app's own check for Docker before it installs anything. */
export function DockerCheck({ mark }: { mark: ReactNode }) {
  return (
    <div role="group" aria-label="The app checks Docker" className="flex w-full max-w-[320px] flex-col gap-2.5">
      <div className={`${row} [&_svg]:size-6`}>
        <span role="img" aria-label="Docker" className="flex">
          {mark}
        </span>
        <span className="flex-1 text-[var(--ink)]" aria-hidden="true">Docker</span>
        <span className="inline-flex items-center gap-1 text-[13px] font-medium text-[#1f7a4d]">
          <Check className="size-3.5" aria-hidden="true" />
          Found
        </span>
      </div>
      <div className={row}>
        <MemoryStick className="size-5 text-[var(--accent)]" aria-hidden="true" />
        <span className="flex-1 text-[var(--ink)]">Memory for Docker</span>
        <span className="inline-flex items-center gap-1 text-[13px] font-medium text-[#1f7a4d]">
          <Check className="size-3.5" aria-hidden="true" />
          Enough
        </span>
      </div>
    </div>
  );
}

/** Your own web address through a Cloudflare tunnel. */
export function DomainRow({ mark }: { mark: ReactNode }) {
  return (
    <div role="group" aria-label="Your own web address" className="flex w-full max-w-[320px] flex-col gap-2.5">
      <div className={row}>
        <Globe className="size-5 text-[var(--accent)]" aria-hidden="true" />
        <span className="flex-1 truncate text-[var(--ink)]">takewon.yourdomain.com</span>
      </div>
      <div className={`${row} [&_svg]:size-5`}>
        <span role="img" aria-label="Cloudflare" className="flex">
          {mark}
        </span>
        <span className="flex-1 text-[var(--ink)]">Free Cloudflare tunnel</span>
        <span className="inline-flex items-center gap-1 text-[13px] font-medium text-[#1f7a4d]">
          <Check className="size-3.5" aria-hidden="true" />
          On
        </span>
      </div>
    </div>
  );
}
