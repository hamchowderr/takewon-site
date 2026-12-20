import { siteFile } from "@/test/site-file";
import { existsSync } from "node:fs";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { EditingAiPage } from "./EditingAiPage";
import { BUILT, BUILT_ASK, BUILT_STEPS, EDITS, HERO, KNOWN, QUESTIONS } from "./editing-ai-data";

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
vi.mock("next/navigation", () => ({
  usePathname: () => "/use-cases/local-ai",
  useRouter: () => ({ push: () => {} }),
  useSearchParams: () => new URLSearchParams(),
}));

const EDITS_TABS = "Say it. It writes the command.";
const KNOWS_TABS = "It knows you and your team";
const tablist = (name: string) => screen.getByRole("tablist", { name });
const tab = (list: string, name: RegExp) => fireEvent.click(within(tablist(list)).getByRole("tab", { name }));
const panel = (list: string) => document.getElementById(tablist(list).querySelector("[role=tab]")!.getAttribute("aria-controls")!)!;
const played = (list: string) => [...panel(list).querySelectorAll("video")].map((v) => v.getAttribute("src"));

// Chowderr 2026-12-13 3:48 PM: this page is the AI that knows the video library's commands, in words close to the
// guest's answer at his live talk, with edits saved into an automation. The only use case page with no ready-mades
// at the bottom: what the agent knows about you and the team goes there instead.
describe("Editing With AI use case page", () => {
  it("has its sections in order, with what the agent knows in place of ready-mades", () => {
    const { container } = render(<EditingAiPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(HERO.title);
    const clips = [...container.querySelectorAll("[data-clip]")].map((s) => s.getAttribute("data-clip"));
    expect(clips).toEqual(["Intro", "Edits", "Where", "Knows", "FAQ", "Close", "Beta"]);
    expect(container.querySelector("#ready-mades")).toBeNull();
  });

  it("says it the way the guest did: hundreds of commands, the exact one, red instead of green", () => {
    render(<EditingAiPage />);
    expect(HERO.lede).toMatch(/hundreds of video commands/);
    expect(HERO.lede).toMatch(/exact command/);
    expect(HERO.lede).toMatch(/green text\? Say red/);
    expect(screen.getByRole("button", { name: /Watch with Sound/ })).toBeInTheDocument();
  });

  it("only uses files that are on the site", () => {
    const { container } = render(<EditingAiPage />);
    const used = [...container.querySelectorAll("[src], [poster], img")]
      .flatMap((el) => [el.getAttribute("src"), el.getAttribute("poster")])
      .map((u) => (u?.startsWith("/_next/image") ? decodeURIComponent(new URL(u, "http://x").searchParams.get("url") ?? "") : u))
      .filter((u): u is string => !!u && u.startsWith("/media/"));
    expect(used.length).toBeGreaterThan(10);
    for (const u of new Set(used)) expect(existsSync(siteFile(u)), u).toBe(true);
    for (const id of [...EDITS.map((e) => e.id), "built"]) {
      if (id !== "built") expect(existsSync(`media-source/media/editing-ai/${id}.mp4`), id).toBe(true);
      expect(existsSync(`media-source/media/editing-ai/chat-${id}.mp4`), `chat-${id}`).toBe(true);
    }
    for (const k of KNOWN) expect(existsSync(`public/media/editing-ai/${k.image}`), k.image).toBe(true);
  });

  it("shows each ask, the command it wrote and the result", () => {
    render(<EditingAiPage />);
    for (const e of EDITS) {
      tab(EDITS_TABS, new RegExp(e.tab));
      const p = panel(EDITS_TABS);
      expect(p).toHaveTextContent(e.ask);
      expect(p).toHaveTextContent(e.command);
      expect(p).toHaveTextContent(e.step);
      expect(played(EDITS_TABS)).toEqual([`/media/editing-ai/chat-${e.id}.mp4`, `/media/editing-ai/${e.id}.mp4`]);
      expect(p).toHaveTextContent(e.reused ? "The command it already had" : "The command it wrote");
    }
    const green = EDITS.find((e) => e.id === "green")!;
    const red = EDITS.find((e) => e.id === "red")!;
    expect(green.command).toContain("fontcolor=green");
    expect(red.command).toBe(green.command.replace("fontcolor=green", "fontcolor=red"));
    // In the real chat the team already had the mirror step, and the red answer weighed the team's caption rule.
    expect(EDITS.filter((e) => e.reused).map((e) => e.id)).toEqual(["mirror"]);
    expect(red.body).toMatch(/team’s rule/);
  });

  it("puts a saved edit into an automation", () => {
    render(<EditingAiPage />);
    tab(EDITS_TABS, /Into an Automation/);
    const p = panel(EDITS_TABS);
    expect(p).toHaveTextContent(BUILT_ASK);
    expect(p).toHaveTextContent(BUILT);
    const steps = within(p).getByRole("list", { name: "How it runs" }).querySelectorAll("li");
    expect([...steps].map((s) => s.textContent)).toEqual(["Starts whenA new video comes in", ...BUILT_STEPS, "ThenFiles land in your Library"]);
    expect(played(EDITS_TABS)).toEqual(["/media/editing-ai/chat-built.mp4"]);
  });

  it("shows what it knows about you and the team, each from the app", () => {
    render(<EditingAiPage />);
    for (const k of KNOWN) {
      tab(KNOWS_TABS, new RegExp(k.tab));
      expect(within(panel(KNOWS_TABS)).getByRole("img", { name: k.alt })).toBeInTheDocument();
      expect(panel(KNOWS_TABS)).toHaveTextContent(k.where);
    }
  });

  it("says no AI is used per video, with no made-up numbers or other companies' names", () => {
    const { container } = render(<EditingAiPage />);
    expect(container.querySelectorAll("#faq button[aria-expanded]")).toHaveLength(QUESTIONS.length);
    const words = container.textContent ?? "";
    expect(words).not.toMatch(/\d+\s?%|hours? saved|\bx faster\b|open source|no server|toolkit|Make\.com|Zapier|credits/i);
    expect(words).not.toMatch(/\bMake\b/);
    expect(words).toMatch(/with no AI/);
    expect(words).toMatch(/takewon does not post them for you/);
  });
});
