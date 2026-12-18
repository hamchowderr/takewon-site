import { FeatureTabs, type FeatureTab } from "@/components/product/FeatureTabs";
import { AROUND_TILES } from "@/components/sections/AroundTheClip";
import { EarlyAccess } from "@/components/sections/EarlyAccess";
import { FEATURE_ROWS } from "@/components/sections/Features";
import { CASES } from "@/components/sections/use-case-data";

/** Every screen recording on the site, by id, with its own title, words and description. */
const RECORDINGS = new Map([...FEATURE_ROWS, ...AROUND_TILES].map((r) => [r.video, { title: r.title, body: r.body, alt: r.alt }]));

/** The recording the hub shows for each group: the first thing that group would see takewon do. */
const HUB_JOB: Record<string, string> = {
  creators: "templates",
  agencies: "brand",
  podcasts: "library",
  music: "editors",
  "recorded-sessions": "zoom",
  "local-ai": "steps",
};

export function caseById(id: string) {
  return CASES.find((c) => c.id === id);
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
