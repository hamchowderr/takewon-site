import Link from "next/link";
import { FeatureTabs, type FeatureTab } from "@/components/product/FeatureTabs";
import { AROUND_TILES } from "@/components/sections/AroundTheClip";
import { EarlyAccess } from "@/components/sections/EarlyAccess";
import { FAQ, Faq } from "@/components/sections/Faq";
import { FEATURE_ROWS } from "@/components/sections/Features";
import { CASES, CASE_CHORES, CASE_JOBS, CASE_LINES } from "@/components/sections/use-case-data";
import { OneInManyOut, WeekWithout } from "@/components/usecases/CaseScenes";

/** Every screen recording on the site, by id, with its own title, words and description. */
const RECORDINGS = new Map([...FEATURE_ROWS, ...AROUND_TILES].map((r) => [r.video, { title: r.title, body: r.body, alt: r.alt }]));

/** Each recording's short name for its pill, and the docs page that explains that part. */
const JOB_TABS: Record<string, { name: string; href: string; cta: string }> = {
  templates: { name: "Start from a ready-made", href: "/docs/automations", cta: "How automations work" },
  moments: { name: "Best moments", href: "/docs/steps-and-jobs", cta: "See the steps" },
  follow: { name: "Follow the speaker", href: "/docs/steps-and-jobs", cta: "See the steps" },
  calendar: { name: "Plan on a calendar", href: "/docs/calendar", cta: "How the calendar works" },
  brand: { name: "Your brand", href: "/docs/brand-kits", cta: "Set up a brand kit" },
  review: { name: "Approval first", href: "/docs/review", cta: "How review works" },
  editors: { name: "Open in your editor", href: "/docs/runs", cta: "See a finished run" },
  files: { name: "Your own storage", href: "/docs/files", cta: "Where files go" },
  library: { name: "Search what was said", href: "/docs/library", cta: "Search your library" },
  runs: { name: "Runs by itself", href: "/docs/runs", cta: "Read a run" },
  zoom: { name: "Meetings come in", href: "/docs/meeting-recordings", cta: "Connect meeting recordings" },
  schedule: { name: "On a schedule", href: "/docs/triggers", cta: "Set when it runs" },
  steps: { name: "Your own steps", href: "/docs/agent", cta: "What the agent can do" },
  mcp: { name: "From your AI apps", href: "/docs/ai-apps", cta: "Use it from AI apps" },
};

/** The recording the hub shows for each group: the first thing that group would see takewon do. */
const HUB_JOB: Record<string, string> = {
  creators: "templates",
  agencies: "brand",
  podcasts: "library",
  music: "editors",
  coaches: "zoom",
  webinars: "follow",
  "local-ai": "steps",
};

/** The questions every group's page answers. */
const QUESTIONS = ["Where does takewon run?", "Is it out yet?", "Can I read and change the code?"];

export function caseById(id: string) {
  return CASES.find((c) => c.id === id);
}

export function caseJobs(id: string) {
  return (CASE_JOBS[id] ?? []).map((v) => ({ video: v, ...RECORDINGS.get(v)!, ...JOB_TABS[v]! }));
}

function jobTabs(id: string): FeatureTab[] {
  return caseJobs(id).map((j) => ({ name: j.name, description: j.body, href: j.href, cta: j.cta, media: { video: j.video, label: j.alt } }));
}

/**
 * One page per group, laid out like n8n's team pages: what the group gets, what comes out of one
 * recording, real screen recordings of the steps, the week without takewon, questions, then the beta form.
 */
export function UseCasePage({ id }: { id: string }) {
  const c = caseById(id)!;
  const others = CASES.filter((x) => x.id !== id);
  return (
    <>
      <section data-clip="Intro" className="uc-hero" aria-labelledby="uc-title">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="uc-crumbs">
            <Link href="/use-cases">Use Cases</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{c.tab}</span>
          </nav>
          <h1 id="uc-title">{c.title}</h1>
          <p className="uc-lede">{c.body}</p>
          <div className="uc-ctas">
            <Link className="btn dark" href="#early">
              Join the Beta
            </Link>
            <Link className="btn" href="/pricing">
              See Pricing
            </Link>
          </div>
        </div>
      </section>

      <section data-clip="Output" className="uc-out" aria-labelledby="uc-out-title">
        <div className="wrap">
          <h2 id="uc-out-title" className="uc-h2">
            What comes out of one recording
          </h2>
          <OneInManyOut input={c.input} outputs={c.outputs} />
        </div>
      </section>

      <FeatureTabs
        id="how"
        clip="How"
        title="How takewon does it"
        lede="Recorded in the app as it runs, one step after another."
        items={jobTabs(id)}
        numbered
      />

      <section data-clip="Without" className="uc-without" aria-labelledby="uc-without-title">
        <div className="wrap">
          <h2 id="uc-without-title" className="uc-h2">
            The week without takewon
          </h2>
          <p className="uc-sub">{c.without}</p>
          <WeekWithout chores={CASE_CHORES[id] ?? []} />
        </div>
      </section>

      <Faq items={FAQ.filter((f) => QUESTIONS.includes(f.q))} />

      <section data-clip="More" className="uc-more" aria-labelledby="uc-more-title">
        <div className="wrap">
          <h2 id="uc-more-title" className="uc-h2">
            Other use cases
          </h2>
          <ul className="uc-more-pills" aria-label="Other use cases">
            {others.map((o) => {
              const OIcon = o.icon;
              return (
                <li key={o.id}>
                  <Link href={`/use-cases/${o.id}`} title={CASE_LINES[o.id]}>
                    <span inert aria-hidden="true" className="flex">
                      <OIcon size={16} />
                    </span>
                    {o.tab}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <EarlyAccess />
    </>
  );
}

/** The hub: every group as a pill, with the recording of what takewon does first for them. */
export function UseCaseHub() {
  const items: FeatureTab[] = CASES.map((c) => {
    const Icon = c.icon;
    const r = RECORDINGS.get(HUB_JOB[c.id]!)!;
    return { name: c.tab, icon: (
        <span inert className="flex">
          <Icon size={16} />
        </span>
      ), description: c.body, href: `/use-cases/${c.id}`, cta: `More for ${c.tab}`, media: { video: HUB_JOB[c.id]!, label: r.alt } };
  });
  return (
    <>
      <section data-clip="Intro" className="uc-hero uc-hero-hub" aria-labelledby="uc-title">
        <div className="wrap">
          <h1 id="uc-title">Built for the people who were in the room</h1>
          <p className="uc-lede">Pick your team to see what takewon makes from one recording, and how.</p>
        </div>
      </section>
      <FeatureTabs id="teams" clip="Teams" title="Who it’s for" lede="Each team gets the same app, set up for the work it does every week." items={items} />
      <EarlyAccess />
    </>
  );
}
