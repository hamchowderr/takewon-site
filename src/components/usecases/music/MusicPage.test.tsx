import { existsSync } from "node:fs";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MusicPage } from "./MusicPage";
import {
  OUTPUTS,
  QUESTIONS,
  READY_MADES,
  SONG_LIBRARY,
  TEASERS,
} from "./music-data";

// media-chrome's custom elements need a real browser; jsdom gets plain elements (the browser test plays them)
vi.mock("@/components/kibo-ui/video-player", () => {
  const Pass = ({ children }: { children?: React.ReactNode }) => (
    <div>{children}</div>
  );
  return {
    VideoPlayer: Pass,
    VideoPlayerControlBar: Pass,
    VideoPlayerPlayButton: () => null,
    VideoPlayerTimeRange: () => null,
    VideoPlayerMuteButton: () => null,
    VideoPlayerContent: (p: React.ComponentProps<"video">) => <video {...p} />,
  };
});
vi.mock("next/navigation", () => ({
  usePathname: () => "/use-cases/music",
  useRouter: () => ({ push: () => {} }),
  useSearchParams: () => new URLSearchParams(),
}));

const TABS = "What one song became";
const tab = (name: RegExp) =>
  fireEvent.click(
    within(screen.getByRole("tablist", { name: TABS })).getByRole("tab", {
      name,
    }),
  );
const played = () =>
  [
    ...screen.getByRole("tabpanel").querySelectorAll("video, [data-clip-src]"),
  ].map((v) => v.getAttribute("src") ?? v.getAttribute("data-clip-src"));

// Chowderr 2026-12-12: the page is Stephen Leap's "Real Estate", on the podcast page's template.
// Its words are explicit in places, so only clean stretches play (his picks, 9:12 and 9:24 PM PT).
describe("Music use case page", () => {
  it("has the template's sections in order, with no measured section", () => {
    const { container } = render(<MusicPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Drop the master. Get the whole rollout.",
    );
    const clips = [...container.querySelectorAll("[data-clip]")].map((s) =>
      s.getAttribute("data-clip"),
    );
    expect(clips).toEqual([
      "Intro",
      "Where",
      "Outputs",
      "Ready-mades",
      "FAQ",
      "Close",
      "Beta",
    ]);
  });

  it("only uses files that are on the site", () => {
    const { container } = render(<MusicPage />);
    const used = [...container.querySelectorAll("[src], [poster], img")]
      .flatMap((el) => [el.getAttribute("src"), el.getAttribute("poster")])
      .map((u) =>
        u?.startsWith("/_next/image")
          ? decodeURIComponent(
              new URL(u, "http://x").searchParams.get("url") ?? "",
            )
          : u,
      )
      .filter((u): u is string => !!u && u.startsWith("/media/"));
    expect(used.length).toBeGreaterThan(8);
    for (const u of new Set(used))
      expect(existsSync(`public${u}`), u).toBe(true);
  });

  it("shows each output on its own tab, made by a ready-made the page lists", () => {
    render(<MusicPage />);
    expect(OUTPUTS.map((o) => o.id)).toEqual([
      "release",
      "lyric",
      "teasers",
      "canvas",
    ]);
    const names = new Set(READY_MADES.map((r) => r.name));
    for (const o of OUTPUTS) expect(names.has(o.made), o.made).toBe(true);
  });

  it("shows every file of each run, and plays only the stretches with no explicit words", () => {
    render(<MusicPage />);
    tab(/Release Video/);
    expect(played()).toEqual([
      "/media/music/release.mp4",
      "/media/music/release-vertical.mp4",
    ]);
    expect(
      within(screen.getByRole("tabpanel")).getByAltText(/^The thumbnail/),
    ).toBeInTheDocument();
    tab(/Lyric Video/);
    expect(played()).toEqual(["/media/music/lyric-verse.mp4"]);
    tab(/Song Teasers/);
    expect(played()).toEqual(
      TEASERS.filter((t) => t.plays).map(
        (t) => `/media/music/teaser-${t.n}.mp4`,
      ),
    );
    // the teaser with explicit words is shown as its picture, and says why it does not play
    expect(
      within(screen.getByRole("tabpanel")).getByText(
        /Teaser 2, not played here/,
      ),
    ).toBeInTheDocument();
    expect(existsSync("public/media/music/teaser-2.mp4")).toBe(false);
    tab(/Spotify Canvas/);
    expect(played()).toEqual([
      "/media/music/canvas-cover.mp4",
      "/media/music/canvas-video.mp4",
    ]);
  });

  it("shows the song's whole Library, with the tab's own folder open", () => {
    render(<MusicPage />);
    for (const o of OUTPUTS) {
      tab(new RegExp(o.tab));
      const tree = within(screen.getByRole("tabpanel")).getByRole("list", {
        name: "The recording's folders in the Library",
      });
      for (const d of SONG_LIBRARY) expect(tree).toHaveTextContent(d.folder);
      const open = SONG_LIBRARY.find((d) => d.folder === o.folder)!;
      expect(open, o.folder).toBeDefined();
      for (const f of open.files)
        expect(within(tree).getAllByText(f)[0], f).toBeInTheDocument();
    }
  });

  it("opens each ready-made as its automation, with what it made", () => {
    const { container } = render(<MusicPage />);
    const rows = [
      ...container.querySelectorAll<HTMLButtonElement>(
        "#ready-mades button[aria-haspopup='dialog']",
      ),
    ];
    expect(rows).toHaveLength(READY_MADES.length);
    expect(
      container.querySelectorAll("#ready-mades a[href^='/docs/']"),
    ).toHaveLength(0);
    READY_MADES.forEach((r, i) => {
      fireEvent.click(rows[i]!);
      const dialog = screen.getByRole("dialog", { name: r.name });
      const steps = within(
        within(dialog).getByRole("list", { name: "How it runs" }),
      ).getAllByRole("listitem");
      expect(steps.map((s) => s.textContent)).toEqual([
        `Starts when${r.when}`,
        ...r.steps,
        "ThenFiles land in your Library",
      ]);
      expect(dialog.querySelector("video")?.getAttribute("src")).toMatch(
        /^\/media\/music\/.+\.mp4$/,
      );
      fireEvent.keyDown(dialog, { key: "Escape" });
    });
  });

  it("leaves Cut To The Beat off, and answers with no made-up numbers or other companies' names", () => {
    const { container } = render(<MusicPage />);
    expect(container.textContent).not.toMatch(/Cut To The Beat/);
    expect(
      container.querySelectorAll("#faq button[aria-expanded]"),
    ).toHaveLength(QUESTIONS.length);
    expect(container.textContent).not.toMatch(
      /\d+\s?%|hours? saved|\bx faster\b|open source|no server|toolkit|Make\.com|Zapier/i,
    );
    // "Make" only as the step name the app shows, never the company
    expect(
      container.textContent!.match(
        /\bMake\b(?! A Spotify Canvas| the artist| each artist)/g,
      ),
    ).toBeNull();
  });
});
