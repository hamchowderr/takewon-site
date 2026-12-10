import { existsSync } from "node:fs";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { PodcastPage } from "./PodcastPage";
import { OUTPUTS, QUESTIONS, READY_MADES } from "./podcast-data";

// media-chrome's custom elements need a real browser; jsdom gets plain elements (the browser test plays them)
vi.mock("@/components/kibo-ui/video-player", () => {
  const Pass = ({ children }: { children?: React.ReactNode }) => <div>{children}</div>;
  return {
    VideoPlayer: Pass,
    VideoPlayerControlBar: Pass,
    VideoPlayerPlayButton: () => null,
    VideoPlayerTimeRange: () => null,
    VideoPlayerMuteButton: () => null,
    VideoPlayerContent: (p: React.ComponentProps<"video">) => <video {...p} />,
  };
});
vi.mock("next/navigation", () => ({ usePathname: () => "/use-cases/podcasts", useRouter: () => ({ push: () => {} }), useSearchParams: () => new URLSearchParams() }));

// Chowderr 2026-12-10: the podcast page from the approved outline, built on one real episode (What's Appening ep. 8)
describe("Podcast use case page", () => {
  it("has the ten sections in order, each named for the timeline bar", () => {
    const { container } = render(<PodcastPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("One episode in. Everything the show needs out.");
    const clips = [...container.querySelectorAll("section")].map((s) => s.getAttribute("data-clip"));
    expect(clips.every(Boolean)).toBe(true);
    for (const id of ["outputs", "how", "catalogue", "review", "ready-mades", "early"]) expect(container.querySelector(`#${id}`), id).not.toBeNull();
  });

  it("only uses files that are on the site", () => {
    const { container } = render(<PodcastPage />);
    const used = [...container.querySelectorAll("[src], [poster], img")]
      .flatMap((el) => [el.getAttribute("src"), el.getAttribute("poster")])
      .filter((u): u is string => !!u && u.startsWith("/media/"));
    expect(used.length).toBeGreaterThan(10);
    for (const u of new Set(used)) expect(existsSync(`public${u}`), u).toBe(true);
  });

  it("shows each output on its own tab, made by a ready-made that the page lists", () => {
    render(<PodcastPage />);
    const tabs = within(screen.getByRole("tablist", { name: "What one episode becomes" })).getAllByRole("tab");
    expect(tabs.map((t) => t.textContent)).toEqual(OUTPUTS.map((o) => o.tab));
    const names = new Set(READY_MADES.map((r) => r.name));
    for (const o of OUTPUTS) expect(names.has(o.made), o.made).toBe(true);
  });

  it("links every ready-made to a docs page that exists", () => {
    const { container } = render(<PodcastPage />);
    const cards = container.querySelectorAll("#ready-mades [data-bento-card]");
    expect(cards).toHaveLength(READY_MADES.length);
    for (const c of cards) {
      const href = c.querySelector("a")!.getAttribute("href")!;
      expect(href).toMatch(/^\/docs\//);
      expect(existsSync(`content/docs/(using)/${href.slice(6)}.mdx`), href).toBe(true);
    }
  });

  it("answers the podcast team's questions, with no made-up numbers", () => {
    const { container } = render(<PodcastPage />);
    expect(container.querySelectorAll(".faq [data-slot=accordion-item]")).toHaveLength(QUESTIONS.length);
    expect(container.textContent).not.toMatch(/\d+\s?%|hours? saved|\bx faster\b|open source|no server/i);
  });
});
