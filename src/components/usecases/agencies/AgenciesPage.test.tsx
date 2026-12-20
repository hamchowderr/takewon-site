import { siteFile } from "@/test/site-file";
import { existsSync } from "node:fs";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AgenciesPage } from "./AgenciesPage";
import { CLIENTS, CLIP_COUNT, DELIVERY, EDITOR_FILES, OUTPUTS, QUESTIONS, READY_MADES } from "./agencies-data";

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
vi.mock("next/navigation", () => ({ usePathname: () => "/use-cases/agencies", useRouter: () => ({ push: () => {} }), useSearchParams: () => new URLSearchParams() }));

const TABS = "What one client's week became";
const tab = (name: RegExp) => fireEvent.click(within(screen.getByRole("tablist", { name: TABS })).getByRole("tab", { name }));

// Chowderr 2026-12-12 approved the outline ("Sure"): the demo team as an agency with two real clients,
// each with its own brand kit, on the podcast page's template
describe("Agencies use case page", () => {
  it("has the template's sections in order, with no measured section", () => {
    const { container } = render(<AgenciesPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Every client on autopilot. Nothing ships unapproved.");
    const clips = [...container.querySelectorAll("[data-clip]")].map((s) => s.getAttribute("data-clip"));
    expect(clips).toEqual(["Intro", "Where", "Outputs", "Ready-mades", "FAQ", "Close", "Beta"]);
  });

  it("only uses files that are on the site", () => {
    const { container } = render(<AgenciesPage />);
    const used = [...container.querySelectorAll("[src], [poster], img")]
      .flatMap((el) => [el.getAttribute("src"), el.getAttribute("poster")])
      .map((u) => (u?.startsWith("/_next/image") ? decodeURIComponent(new URL(u, "http://x").searchParams.get("url") ?? "") : u))
      .filter((u): u is string => !!u && u.startsWith("/media/"));
    expect(used.length).toBeGreaterThan(10);
    for (const u of new Set(used)) expect(existsSync(siteFile(u)), u).toBe(true);
  });

  it("shows each output on its own tab in the outline's order, made by a ready-made the page lists", () => {
    render(<AgenciesPage />);
    expect(OUTPUTS.map((o) => o.id)).toEqual(["clips", "approval", "editor", "board", "delivered"]);
    const names = new Set(READY_MADES.map((r) => r.name));
    for (const o of OUTPUTS) expect(names.has(o.made), o.made).toBe(true);
  });

  it("shows every branded clip of both clients", () => {
    render(<AgenciesPage />);
    tab(/Branded Clips/);
    const srcs = [...screen.getByRole("tabpanel").querySelectorAll("[data-clip-src]")].map((v) => v.getAttribute("data-clip-src"));
    expect(srcs).toEqual(CLIENTS.flatMap((c) => Array.from({ length: CLIP_COUNT }, (_, i) => `/media/agencies/${c.id}-clip-${i + 1}.mp4`)));
  });

  it("shows the client's portal and review room, and every file the editor gets", () => {
    render(<AgenciesPage />);
    tab(/Client Approval/);
    expect(within(screen.getByRole("tabpanel")).getByAltText(/^The client.s portal/)).toBeInTheDocument();
    expect(within(screen.getByRole("tabpanel")).getByAltText(/^The review room/)).toBeInTheDocument();
    tab(/Editor Timeline/);
    const files = within(screen.getByRole("list", { name: "The files it gives your editor" })).getAllByRole("listitem");
    expect(files).toHaveLength(EDITOR_FILES.length);
  });

  it("shows the client's whole delivery folder, with the tab's own folder open", () => {
    render(<AgenciesPage />);
    for (const o of OUTPUTS) {
      tab(new RegExp(o.tab));
      const tree = within(screen.getByRole("tabpanel")).getByRole("list", { name: "The recording's folders in the Library" });
      for (const d of DELIVERY) expect(tree).toHaveTextContent(d.folder);
      const open = DELIVERY.find((d) => d.folder === o.folder)!;
      expect(open, o.folder).toBeDefined();
      for (const f of open.files) expect(within(tree).getAllByText(f)[0], f).toBeInTheDocument();
    }
  });

  it("opens each ready-made as its automation, with what it made", () => {
    const { container } = render(<AgenciesPage />);
    const rows = [...container.querySelectorAll<HTMLButtonElement>("#ready-mades button[aria-haspopup='dialog']")];
    expect(rows).toHaveLength(READY_MADES.length);
    expect(container.querySelectorAll("#ready-mades a[href^='/docs/']")).toHaveLength(0);
    READY_MADES.forEach((r, i) => {
      fireEvent.click(rows[i]!);
      const dialog = screen.getByRole("dialog", { name: r.name });
      const steps = within(within(dialog).getByRole("list", { name: "How it runs" })).getAllByRole("listitem");
      expect(steps.map((s) => s.textContent)).toEqual([`Starts when${r.when}`, ...r.steps, "ThenFiles land in your Library"]);
      expect(dialog.querySelector("video")?.getAttribute("src")).toMatch(/^\/media\/agencies\/.+\.mp4$/);
      fireEvent.keyDown(dialog, { key: "Escape" });
    });
  });

  it("answers what agencies ask, with no made-up numbers or other companies' names", () => {
    const { container } = render(<AgenciesPage />);
    expect(container.querySelectorAll("#faq button[aria-expanded]")).toHaveLength(QUESTIONS.length);
    expect(container.textContent).toMatch(/Business edition/);
    expect(container.textContent).not.toMatch(/\d+\s?%|hours? saved|\bx faster\b|open source|no server|toolkit|\bMake\b|Zapier/i);
  });
});
