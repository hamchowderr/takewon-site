import { siteFile } from "@/test/site-file";
import { existsSync } from "node:fs";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { RecordedSessionsPage } from "./RecordedSessionsPage";
import { CAROUSEL_SLIDES, CHAPTERS, CLIPS, OUTPUTS, QUESTIONS, READY_MADES, SESSION_LIBRARY, TRANSCRIPT } from "./sessions-data";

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
vi.mock("next/navigation", () => ({ usePathname: () => "/use-cases/recorded-sessions", useRouter: () => ({ push: () => {} }), useSearchParams: () => new URLSearchParams() }));

const TABS = "What one session became";

// Chowderr 2026-12-11 10:13 PM approved the outline: one Recorded Sessions page (coaches and webinars together),
// built on the podcast page's template from one real talk (AI Cafe, to a live room)
describe("Recorded Sessions use case page", () => {
  it("has the template's sections in order, with no measured section", () => {
    const { container } = render(<RecordedSessionsPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Every session you teach, cut into chapters and clips.");
    const clips = [...container.querySelectorAll("[data-clip]")].map((s) => s.getAttribute("data-clip"));
    expect(clips).toEqual(["Intro", "Where", "Outputs", "Ready-mades", "FAQ", "Close", "Beta"]);
  });

  it("only uses files that are on the site", () => {
    const { container } = render(<RecordedSessionsPage />);
    const used = [...container.querySelectorAll("[src], [poster], img")]
      .flatMap((el) => [el.getAttribute("src"), el.getAttribute("poster")])
      .map((u) => (u?.startsWith("/_next/image") ? decodeURIComponent(new URL(u, "http://x").searchParams.get("url") ?? "") : u))
      .filter((u): u is string => !!u && u.startsWith("/media/"));
    expect(used.length).toBeGreaterThan(10);
    for (const u of new Set(used)) expect(existsSync(siteFile(u)), u).toBe(true);
  });

  it("shows each output on its own tab in the outline's order, made by a ready-made the page lists", () => {
    render(<RecordedSessionsPage />);
    const tabs = within(screen.getByRole("tablist", { name: TABS })).getAllByRole("tab");
    expect(tabs.map((t) => t.textContent)).toEqual(expect.arrayContaining(OUTPUTS.map((o) => expect.stringContaining(o.tab))));
    expect(OUTPUTS.map((o) => o.id)).toEqual(["replay", "chapters", "clips", "transcript", "carousel"]);
    const names = new Set(READY_MADES.map((r) => r.name));
    for (const o of OUTPUTS) expect(names.has(o.made), o.made).toBe(true);
  });

  it("opens each ready-made as its automation: what starts it, its steps and what it made", () => {
    const { container } = render(<RecordedSessionsPage />);
    const rows = [...container.querySelectorAll<HTMLButtonElement>("#ready-mades button[aria-haspopup='dialog']")];
    expect(rows).toHaveLength(READY_MADES.length);
    expect(container.querySelectorAll("#ready-mades a[href^='/docs/']")).toHaveLength(0);
    READY_MADES.forEach((r, i) => {
      fireEvent.click(rows[i]!);
      const dialog = screen.getByRole("dialog", { name: r.name });
      const steps = within(within(dialog).getByRole("list", { name: "How it runs" })).getAllByRole("listitem");
      expect(steps.map((s) => s.textContent)).toEqual([`Starts when${r.when}`, ...r.steps, "ThenFiles land in your Library"]);
      expect(dialog.querySelector("video")?.getAttribute("src")).toMatch(/^\/media\/recorded-sessions\/.+\.mp4$/);
      fireEvent.keyDown(dialog, { key: "Escape" });
    });
  });

  it("shows every highlight clip it made", () => {
    render(<RecordedSessionsPage />);
    fireEvent.click(within(screen.getByRole("tablist", { name: TABS })).getByRole("tab", { name: /Highlight Clips/ }));
    const srcs = [...screen.getByRole("tabpanel").querySelectorAll("video")].map((v) => v.getAttribute("src"));
    expect(srcs).toEqual(CLIPS.map((n) => `/media/recorded-sessions/clip-${n}.mp4`));
  });

  it("lists every chapter, and a chapter jumps the video there", () => {
    render(<RecordedSessionsPage />);
    fireEvent.click(within(screen.getByRole("tablist", { name: TABS })).getByRole("tab", { name: /Chapters/ }));
    const items = within(screen.getByRole("list", { name: "The talk's chapters" })).getAllByRole("button");
    expect(items).toHaveLength(CHAPTERS.length);
    CHAPTERS.forEach((c, i) => expect(items[i]).toHaveTextContent(`${c.at}${c.title}`));
    const video = screen.getByRole("tabpanel").querySelector("video")!;
    const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    fireEvent.click(items[5]!);
    expect(video.currentTime).toBe(CHAPTERS[5]!.t);
    play.mockRestore();
  });

  it("shows every folder the session filled, with the tab's own folder open", () => {
    render(<RecordedSessionsPage />);
    const tablist = screen.getByRole("tablist", { name: TABS });
    for (const o of OUTPUTS) {
      fireEvent.click(within(tablist).getByRole("tab", { name: new RegExp(o.tab) }));
      const tree = within(screen.getByRole("tabpanel")).getByRole("list", { name: "The recording's folders in the Library" });
      for (const d of SESSION_LIBRARY) expect(tree).toHaveTextContent(d.folder.replace(/^Finished\//, ""));
      const open = SESSION_LIBRARY.find((d) => d.folder === o.folder)!;
      expect(open, o.folder).toBeDefined();
      for (const f of open.files) expect(within(tree).getAllByText(f)[0], f).toBeInTheDocument();
    }
  });

  it("shows every carousel slide, ending on the slide that sends people to the replay", () => {
    render(<RecordedSessionsPage />);
    fireEvent.click(within(screen.getByRole("tablist", { name: TABS })).getByRole("tab", { name: /Carousel/ }));
    const slides = within(screen.getByRole("group", { name: "Pick a slide" })).getAllByRole("button");
    expect(slides).toHaveLength(CAROUSEL_SLIDES.length);
    expect(slides.at(-1)).toHaveAccessibleName(`Slide ${CAROUSEL_SLIDES.length}: Watch the whole talk`);
  });

  it("times each transcript line to the session", () => {
    render(<RecordedSessionsPage />);
    fireEvent.click(within(screen.getByRole("tablist", { name: TABS })).getByRole("tab", { name: /Transcript/ }));
    expect(within(screen.getByRole("list", { name: /transcript/ })).getAllByRole("button")).toHaveLength(TRANSCRIPT.length);
  });

  it("answers the questions people who teach ask, with no made-up numbers", () => {
    const { container } = render(<RecordedSessionsPage />);
    expect(container.querySelectorAll("#faq button[aria-expanded]")).toHaveLength(QUESTIONS.length);
    expect(container.textContent).toMatch(/that is yours to ask/);
    expect(container.textContent).not.toMatch(/\d+\s?%|hours? saved|\bx faster\b|open source|no server|toolkit|\bMake\b|Zapier/i);
  });
});
