import { existsSync } from "node:fs";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { EditingAiPage } from "./EditingAiPage";
import {
  BUILT,
  BUILT_STEPS,
  CLIPS,
  LIBRARY,
  OUTPUTS,
  QUESTIONS,
  READY_MADES,
  REQUEST,
} from "./editing-ai-data";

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
  usePathname: () => "/use-cases/local-ai",
  useRouter: () => ({ push: () => {} }),
  useSearchParams: () => new URLSearchParams(),
}));

const TABS = "What one request built";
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

// Chowderr 2026-12-13: rebuild Editing With AI on the use case template, from a real request typed to the
// agent on the demo team, the automation it built, and that automation's test run on his talk to camera.
describe("Editing With AI use case page", () => {
  it("has the template's sections in order", () => {
    const { container } = render(<EditingAiPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Describe the edit once. It runs on every recording.",
    );
    const clips = [...container.querySelectorAll("[data-clip]")].map((s) => s.getAttribute("data-clip"));
    expect(clips).toEqual(["Intro", "Where", "Outputs", "Ready-mades", "FAQ", "Close", "Beta"]);
  });

  it("only uses files that are on the site", () => {
    const { container } = render(<EditingAiPage />);
    const used = [...container.querySelectorAll("[src], [poster], img")]
      .flatMap((el) => [el.getAttribute("src"), el.getAttribute("poster")])
      .map((u) =>
        u?.startsWith("/_next/image")
          ? decodeURIComponent(new URL(u, "http://x").searchParams.get("url") ?? "")
          : u,
      )
      .filter((u): u is string => !!u && u.startsWith("/media/"));
    expect(used.length).toBeGreaterThan(6);
    for (const u of new Set(used)) expect(existsSync(`public${u}`), u).toBe(true);
  });

  it("shows the request, the automation it built and that automation's files", () => {
    render(<EditingAiPage />);
    expect(OUTPUTS.map((o) => o.id)).toEqual(["ask", "built", "clean", "clips"]);
    tab(/The Request/);
    expect(played()).toEqual(["/media/editing-ai/hero.mp4"]);
    expect(screen.getByRole("tabpanel")).toHaveTextContent(REQUEST);
    tab(/The Automation/);
    const steps = within(screen.getByRole("tabpanel"))
      .getByRole("list", { name: "How it runs" })
      .querySelectorAll("li");
    expect([...steps].map((s) => s.textContent)).toEqual([
      "Starts whenA new video comes in",
      ...BUILT_STEPS,
      "ThenFiles land in your Library",
    ]);
    expect(screen.getByRole("img", { name: new RegExp(BUILT) })).toBeInTheDocument();
    tab(/Cleaned Up/);
    expect(played()).toEqual(["/media/editing-ai/clean.mp4"]);
    tab(/Vertical Clips/);
    expect(played()).toEqual(CLIPS.map((n) => `/media/editing-ai/clip-${n}.mp4`));
  });

  it("shows the recording's whole Library, with the tab's own folder open", () => {
    render(<EditingAiPage />);
    for (const o of OUTPUTS) {
      tab(new RegExp(o.tab));
      const tree = within(screen.getByRole("tabpanel")).getByRole("list", {
        name: "The recording's folders in the Library",
      });
      for (const d of LIBRARY) expect(tree).toHaveTextContent(d.folder);
      const open = LIBRARY.find((d) => d.folder === o.folder)!;
      expect(open, o.folder).toBeDefined();
      for (const f of open.files) expect(within(tree).getAllByText(f)[0], f).toBeInTheDocument();
    }
  });

  it("opens each ready-made as its automation, with what it made from the same talk", () => {
    const { container } = render(<EditingAiPage />);
    const rows = [...container.querySelectorAll<HTMLButtonElement>("#ready-mades button[aria-haspopup='dialog']")];
    expect(rows).toHaveLength(READY_MADES.length);
    READY_MADES.forEach((r, i) => {
      fireEvent.click(rows[i]!);
      const dialog = screen.getByRole("dialog", { name: r.name });
      expect(dialog.querySelector("video")?.getAttribute("src")).toMatch(/^\/media\/creators\/.+\.mp4$/);
      fireEvent.keyDown(dialog, { key: "Escape" });
    });
  });

  it("says no AI is used per video, with no made-up numbers or other companies' names", () => {
    const { container } = render(<EditingAiPage />);
    expect(container.querySelectorAll("#faq button[aria-expanded]")).toHaveLength(QUESTIONS.length);
    expect(container.textContent).not.toMatch(
      /\d+\s?%|hours? saved|\bx faster\b|open source|no server|toolkit|Make\.com|Zapier|credits/i,
    );
    expect(container.textContent).not.toMatch(/\bMake\b/);
    expect(container.textContent).toMatch(/no AI used per video/);
    expect(container.textContent).toMatch(/takewon does not post them for you/);
  });
});
