import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CASES, CASE_LINES } from "@/components/sections/use-case-data";
import { caseById } from "@/components/sections/UseCasePage";
import { PodcastPage } from "@/components/usecases/podcast/PodcastPage";
import { HERO as PODCAST_HERO } from "@/components/usecases/podcast/podcast-data";
import { AgenciesPage } from "@/components/usecases/agencies/AgenciesPage";
import { HERO as AGENCIES_HERO } from "@/components/usecases/agencies/agencies-data";
import { MusicPage } from "@/components/usecases/music/MusicPage";
import { HERO as MUSIC_HERO } from "@/components/usecases/music/music-data";
import { CreatorsPage } from "@/components/usecases/creators/CreatorsPage";
import { HERO as CREATORS_HERO } from "@/components/usecases/creators/creators-data";
import { EditingAiPage } from "@/components/usecases/editing-ai/EditingAiPage";
import { HERO as EDITING_AI_HERO } from "@/components/usecases/editing-ai/editing-ai-data";
import { RecordedSessionsPage } from "@/components/usecases/recorded-sessions/RecordedSessionsPage";
import { HERO as SESSIONS_HERO } from "@/components/usecases/recorded-sessions/sessions-data";

/** Pages built from the use case template: their own hero words stand as the description. */
const OWN_HERO: Record<string, { title: string; lede: string }> = { podcasts: PODCAST_HERO, "recorded-sessions": SESSIONS_HERO, agencies: AGENCIES_HERO, music: MUSIC_HERO, creators: CREATORS_HERO, "local-ai": EDITING_AI_HERO };

export const dynamicParams = false;

export function generateStaticParams() {
  return CASES.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const c = caseById(id);
  if (!c) return {};
  const hero = OWN_HERO[c.id];
  const description = hero ? `${hero.title} ${hero.lede}` : `${CASE_LINES[c.id]}. ${c.body}`;
  const url = `/use-cases/${c.id}`;
  return {
    title: `takewon for ${c.tab}`,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: "takewon", title: `takewon for ${c.tab}`, description, url },
    twitter: { card: "summary_large_image", title: `takewon for ${c.tab}`, description },
  };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!caseById(id)) notFound();
  if (id === "podcasts") return <PodcastPage />;
  if (id === "recorded-sessions") return <RecordedSessionsPage />;
  if (id === "agencies") return <AgenciesPage />;
  if (id === "music") return <MusicPage />;
  if (id === "creators") return <CreatorsPage />;
  if (id === "local-ai") return <EditingAiPage />;
  notFound();
}
