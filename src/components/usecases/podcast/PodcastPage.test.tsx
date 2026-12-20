import { siteFile } from "@/test/site-file";
import { existsSync } from "node:fs";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { PodcastPage } from "./PodcastPage";
import { CAROUSEL_SLIDES, EPISODE_LIBRARY, OUTPUTS, QUESTIONS, READY_MADES, TRANSCRIPT } from "./podcast-data";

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

// Chowderr 2026-12-10: the podcast page from the approved outline, built on one real episode (What's Appening ep. 8),
// redesigned the same day from registry blocks (Hyperblur, Ballmac) after reference research
describe("Podcast use case page", () => {
  it("has every section in order, each named for the timeline bar", () => {
    const { container } = render(<PodcastPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("One episode in. Everything the show needs out.");
    const clips = [...container.querySelectorAll("[data-clip]")].map((s) => s.getAttribute("data-clip"));
    expect(clips).toEqual(["Intro", "Where", "Outputs", "How", "Measured", "Ready-mades", "FAQ", "Close", "Beta"]);
    for (const id of ["outputs", "how", "ready-mades", "faq", "early"]) expect(container.querySelector(`#${id}`), id).not.toBeNull();
  });

  it("only uses files that are on the site", () => {
    const { container } = render(<PodcastPage />);
    const used = [...container.querySelectorAll("[src], [poster], img")]
      .flatMap((el) => [el.getAttribute("src"), el.getAttribute("poster")])
      .map((u) => (u?.startsWith("/_next/image") ? decodeURIComponent(new URL(u, "http://x").searchParams.get("url") ?? "") : u))
      .filter((u): u is string => !!u && u.startsWith("/media/"));
    expect(used.length).toBeGreaterThan(10);
    for (const u of new Set(used)) expect(existsSync(siteFile(u)), u).toBe(true);
  });

  it("opens on the real line from the episode, with a way to hear it", () => {
    render(<PodcastPage />);
    expect(screen.getByText(/start with understanding APIs/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Watch with Sound/ })).toBeInTheDocument();
  });

  it("shows each output on its own tab, made by a ready-made that the page lists", () => {
    render(<PodcastPage />);
    const tabs = within(screen.getByRole("tablist", { name: "One episode, everything that comes out" })).getAllByRole("tab");
    expect(tabs).toHaveLength(OUTPUTS.length);
    OUTPUTS.forEach((o, i) => expect(tabs[i]).toHaveTextContent(o.tab));
    const names = new Set(READY_MADES.map((r) => r.name));
    for (const o of OUTPUTS) expect(names.has(o.made), o.made).toBe(true);
  });

  // Chowderr 2026-12-10 8:55 PM: a ready-made opens its automation on the page, not the docs
  it("opens each ready-made as its automation: what starts it, its steps and what it made", () => {
    const { container } = render(<PodcastPage />);
    const rows = [...container.querySelectorAll<HTMLButtonElement>("#ready-mades button[aria-haspopup='dialog']")];
    expect(rows).toHaveLength(READY_MADES.length);
    expect(container.querySelectorAll("#ready-mades a[href^='/docs/']")).toHaveLength(0);
    READY_MADES.forEach((r, i) => {
      expect(rows[i]).toHaveTextContent(r.name);
      fireEvent.click(rows[i]!);
      const dialog = screen.getByRole("dialog", { name: r.name });
      expect(dialog).toHaveTextContent(r.when);
      const steps = within(within(dialog).getByRole("list", { name: "How it runs" })).getAllByRole("listitem");
      expect(steps.map((s) => s.textContent)).toEqual([`Starts when${r.when}`, ...r.steps, "ThenFiles land in your Library"]);
      expect(dialog.querySelector("video")?.getAttribute("src")).toMatch(/^\/media\/podcasts\/.+\.mp4$/);
      fireEvent.keyDown(dialog, { key: "Escape" });
    });
  });

  // Chowderr 2026-12-10 10:04 PM: show everything each output made, not a sample
  it("shows every clip, teaser and thumbnail it made", () => {
    render(<PodcastPage />);
    const tabs = within(screen.getByRole("tablist", { name: "One episode, everything that comes out" })).getAllByRole("tab");
    const panel = () => screen.getByRole("tabpanel");
    const pick = (label: string) => fireEvent.click(tabs.find((t) => t.textContent?.includes(label))!);
    pick("Speaker Clips");
    expect([...panel().querySelectorAll("[data-clip-src]")].map((v) => v.getAttribute("data-clip-src"))).toEqual(["/media/podcasts/speaker-clip.mp4", "/media/podcasts/speaker-clip-2.mp4"]);
    pick("Teasers");
    expect([...panel().querySelectorAll("video")].map((v) => v.getAttribute("src"))).toEqual([15, 30, 60].map((n) => `/media/podcasts/teaser-${n}.mp4`));
    pick("Thumbnails");
    expect(within(panel()).getAllByRole("img", { name: /^Thumbnail \d of 3/ })).toHaveLength(3);
  });

  it("shows the YouTube video the way it sits on YouTube, with no made-up counts", () => {
    render(<PodcastPage />);
    const tabs = within(screen.getByRole("tablist", { name: "One episode, everything that comes out" })).getAllByRole("tab");
    fireEvent.click(tabs.find((t) => t.textContent?.includes("YouTube"))!);
    const watch = within(screen.getByRole("tabpanel")).getByRole("figure", { name: "How the video looks on YouTube" });
    expect(watch.querySelector("video")?.getAttribute("src")).toBe("/media/podcasts/youtube-episode.mp4");
    expect(watch).toHaveTextContent("Whats Appening Ep 8");
    expect(watch).toHaveTextContent("Northlight Media");
    expect(watch.textContent).not.toMatch(/views|subscribers|likes|\d+K/i);
  });

  it("shows where episodes come in and what they are made for, each app named and explained", () => {
    const { container } = render(<PodcastPage />);
    const where = container.querySelector<HTMLElement>("[data-clip='Where']")!;
    const names = within(where).getAllByRole("button").map((b) => b.textContent?.replace(/:.*/, ""));
    expect(names).toEqual([
      ...["Zoom", "Google Meet", "Microsoft Teams", "Dropbox", "Google Drive", "OneDrive"].map((n) => `Comes in from ${n}`),
      ...["YouTube", "Spotify", "Apple Podcasts", "TikTok", "Instagram"].map((n) => `Made for ${n}`),
    ]);
    const spotify = within(where).getByRole("button", { name: /Made for Spotify: The MP3, brought to -14 LUFS/ });
    fireEvent.click(spotify);
    expect(spotify).toHaveAttribute("aria-pressed", "true");
  });

  // Chowderr 2026-12-10 8:06 PM: show all 7 slides, nothing blank beside a tab, a better transcript
  // Chowderr 2026-12-10 8:55 PM: show every folder the episode filled, not only the finished output
  it("shows every folder the episode filled in the Library, with the tab's own folder open", () => {
    render(<PodcastPage />);
    const tablist = screen.getByRole("tablist", { name: "One episode, everything that comes out" });
    for (const o of OUTPUTS) {
      fireEvent.click(within(tablist).getByRole("tab", { name: new RegExp(o.tab) }));
      const tree = within(screen.getByRole("tabpanel")).getByRole("list", { name: "The recording's folders in the Library" });
      expect(tree, o.id).toHaveTextContent("Uploads");
      for (const d of EPISODE_LIBRARY) expect(tree).toHaveTextContent(d.folder.replace(/^Finished\//, ""));
      const open = EPISODE_LIBRARY.find((d) => d.folder === o.folder)!;
      expect(open, o.folder).toBeDefined();
      for (const f of open.files) expect(within(tree).getByText(f), f).toBeInTheDocument();
    }
  });

  it("shows every carousel slide, each one picked by its own button", () => {
    render(<PodcastPage />);
    const tablist = screen.getByRole("tablist", { name: "One episode, everything that comes out" });
    fireEvent.click(within(tablist).getByRole("tab", { name: /Carousel/ }));
    const slides = within(screen.getByRole("group", { name: "Pick a slide" })).getAllByRole("button");
    expect(slides).toHaveLength(CAROUSEL_SLIDES.length);
    CAROUSEL_SLIDES.forEach((t, i) => expect(slides[i]).toHaveAccessibleName(`Slide ${i + 1}: ${t}`));
    fireEvent.click(slides[4]!);
    expect(slides[4]).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(/5 of 8/)).toBeInTheDocument();
  });

  it("times each transcript line to the episode, and a line jumps the video there", () => {
    render(<PodcastPage />);
    const tablist = screen.getByRole("tablist", { name: "One episode, everything that comes out" });
    fireEvent.click(within(tablist).getByRole("tab", { name: /Transcript/ }));
    const lines = within(screen.getByRole("list", { name: /transcript/ })).getAllByRole("button");
    expect(lines).toHaveLength(TRANSCRIPT.length);
    const video = screen.getByRole("tabpanel").querySelector("video")!;
    expect(video.getAttribute("src")).toBe("/media/podcasts/transcript-clip.mp4");
    const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    fireEvent.click(lines[2]!);
    expect(video.currentTime).toBe(TRANSCRIPT[2]!.t);
    expect(play).toHaveBeenCalled();
    play.mockRestore();
  });

  // Chowderr 2026-12-10 8:08 PM: everything in the ready-mades fully visible, and playing like a video
  it("gives every ready-made a muted video of what it makes, loaded only when needed", () => {
    const { container } = render(<PodcastPage />);
    const card = container.querySelector("#ready-mades .hb-we1-float")!;
    const videos = [...card.querySelectorAll("video")];
    expect(videos).toHaveLength(READY_MADES.length);
    for (const v of videos) {
      expect(v.muted, v.src).toBe(true);
      expect(v).toHaveAttribute("preload", "none");
      expect(v.getAttribute("poster")).toMatch(/^\/media\/podcasts\/.+\.jpg$/);
    }
  });

  it("answers the podcast team's questions, with no made-up numbers", () => {
    const { container } = render(<PodcastPage />);
    expect(container.querySelectorAll("#faq button[aria-expanded]")).toHaveLength(QUESTIONS.length);
    expect(container.textContent).not.toMatch(/\d+\s?%|hours? saved|\bx faster\b|open source|no server/i);
  });
});
