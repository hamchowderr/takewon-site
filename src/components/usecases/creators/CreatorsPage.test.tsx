import { siteFile } from "@/test/site-file";
import { existsSync } from "node:fs";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CreatorsPage } from "./CreatorsPage";
import {
  CLIPS,
  LIBRARY,
  OPENINGS,
  OUTPUTS,
  QUESTIONS,
  READY_MADES,
} from "./creators-data";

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
  usePathname: () => "/use-cases/creators",
  useRouter: () => ({ push: () => {} }),
  useSearchParams: () => new URLSearchParams(),
}));

const TABS = "What one video became";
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

// Chowderr 2026-12-13: the page is his own talk to camera at a Claude event (4K, 3:55), run through the
// creator ready-mades on the demo team, on the podcast page's template.
describe("Creators use case page", () => {
  it("has the template's sections in order, with no measured section", () => {
    const { container } = render(<CreatorsPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Hit record. The clips make themselves.",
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
    const { container } = render(<CreatorsPage />);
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
      expect(existsSync(siteFile(u)), u).toBe(true);
  });

  it("shows each output on its own tab, made by a ready-made the page lists", () => {
    render(<CreatorsPage />);
    expect(OUTPUTS.map((o) => o.id)).toEqual(["clips", "openings", "broll", "clean"]);
    const names = new Set(READY_MADES.map((r) => r.name));
    for (const o of OUTPUTS) expect(names.has(o.made), o.made).toBe(true);
  });

  it("plays the real files of each run", () => {
    render(<CreatorsPage />);
    tab(/Vertical Clips/);
    expect(played()).toEqual(CLIPS.map((n) => `/media/creators/clip-${n}.mp4`));
    tab(/Opening Lines/);
    expect(played()).toEqual(OPENINGS.map((_, i) => `/media/creators/opening-${i + 1}.mp4`));
    for (const line of OPENINGS)
      expect(within(screen.getByRole("tabpanel")).getByText(new RegExp(line.replace(/[.?]/g, "\\$&")))).toBeInTheDocument();
    tab(/B-Roll/);
    expect(played()).toEqual(["/media/creators/broll.mp4"]);
    tab(/Cleaned Up/);
    expect(played()).toEqual(["/media/creators/clean.mp4"]);
  });

  it("shows the recording's whole Library, with the tab's own folder open", () => {
    render(<CreatorsPage />);
    for (const o of OUTPUTS) {
      tab(new RegExp(o.tab));
      const tree = within(screen.getByRole("tabpanel")).getByRole("list", {
        name: "The recording's folders in the Library",
      });
      for (const d of LIBRARY) expect(tree).toHaveTextContent(d.folder);
      const open = LIBRARY.find((d) => d.folder === o.folder)!;
      expect(open, o.folder).toBeDefined();
      for (const f of open.files)
        expect(within(tree).getAllByText(f)[0], f).toBeInTheDocument();
    }
  });

  it("opens each ready-made as its automation, with what it made", () => {
    const { container } = render(<CreatorsPage />);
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
        /^\/media\/creators\/.+\.mp4$/,
      );
      fireEvent.keyDown(dialog, { key: "Escape" });
    });
  });

  it("answers with no made-up numbers, other companies' names or a word that it posts for you", () => {
    const { container } = render(<CreatorsPage />);
    expect(
      container.querySelectorAll("#faq button[aria-expanded]"),
    ).toHaveLength(QUESTIONS.length);
    expect(container.textContent).not.toMatch(
      /\d+\s?%|hours? saved|\bx faster\b|open source|no server|toolkit|Make\.com|Zapier/i,
    );
    expect(container.textContent).not.toMatch(/\bMake\b/);
    expect(container.textContent).toMatch(/takewon does not post them for you/);
    for (const app of ["YouTube", "TikTok", "Instagram", "Facebook"])
      expect(container.textContent).toContain(`Made for ${app}`);
  });
});
