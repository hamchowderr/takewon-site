import { readFileSync } from "node:fs";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MENU } from "@/components/menu";
import { MCP_URL } from "@/lib/contact";
import { MCP_CONNECT, MCP_TOOLS } from "@/lib/mcp-tools";
import sitemap from "../sitemap";

vi.mock("next/navigation", () => ({ usePathname: () => "/", useRouter: () => ({ push: vi.fn() }), useSearchParams: () => new URLSearchParams() }));
// Shiki's WebAssembly highlighter does not load in jsdom; the browser tests cover the real code block.
vi.mock("@/components/ai-elements/code-block", () => ({
  CodeBlock: ({ code, children }: { code: string; children?: React.ReactNode }) => (
    <div>
      <pre>{code}</pre>
      {children}
    </div>
  ),
  CodeBlockCopyButton: (props: React.ComponentProps<"button">) => <button type="button" {...props} />,
}));

// Chowderr 2026-12-02: "Every thing under 'Product' should have their own pages as well."
const LOAD: Record<string, () => Promise<{ default: () => React.JSX.Element }>> = {
  features: () => import("./features/page"),
  "how-it-works": () => import("./how-it-works/page"),
  "ai-apps": () => import("./ai-apps/page"),
  install: () => import("./install/page"),
};
const PRODUCT = MENU.find((g) => g.label === "Product")!.items;

describe("the Product pages", () => {
  it("every Product menu item is its own page, not a part of the home page or a doc", () => {
    for (const i of PRODUCT) {
      expect(i.href, i.label).not.toContain("#");
      expect(i.href, i.label).not.toMatch(/^\/docs\//);
    }
    expect(PRODUCT.map((i) => i.href)).toEqual(["/features", "/how-it-works", "/ai-apps", "/install", "/beta"]);
  });

  it("are in the sitemap", () => {
    const urls = sitemap().map((e) => new URL(e.url).pathname);
    for (const i of PRODUCT) expect(urls, i.href).toContain(i.href);
  });

  it.each([
    ["features", "Build it once. Every recording runs by itself.", "Features"],
    ["how-it-works", "From a recording to clips for every feed", "How It Works"],
    ["ai-apps", "Run takewon from inside your AI app", "Use from AI Apps"],
    ["install", "Runs on your own computer, or on a server you own", "Install on Your Computer"],
  ])("/%s has its headline, its place in the menu, and the beta form", async (dir, h1, label) => {
    const { default: Page } = await LOAD[dir]!();
    const { container } = render(<Page />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(h1);
    expect(container.querySelector(".uc-eyebrow")).toHaveTextContent(`Product/${label}`);
    expect(container.querySelector("#early")).not.toBeNull();
  });

  // Chowderr 2026-12-02: "Did you look at n8n pages?" Features follows n8n's Build, Run and Govern parts.
  // Chowderr 2026-12-09: "it repeats the home page", so each part is a bento grid. He then chose
  // "Play recordings in the cards": Build, Run and Deliver cards loop the app's own screen recordings.
  it("/features has Build, Run and Deliver as bento grids whose cards play the app's recordings", async () => {
    const { default: Page } = await LOAD.features!();
    const { container } = render(<Page />);
    const parts = Array.from(container.querySelectorAll<HTMLElement>("section[data-bento-part]"));
    expect(parts.map((p) => p.id)).toEqual(["build", "run", "deliver", "also"]);
    for (const part of parts) {
      const cards = part.querySelectorAll("[data-bento-card]");
      expect(cards, part.id).toHaveLength(4);
      for (const card of cards) {
        expect(card.querySelector("h3"), part.id).not.toBeNull();
        expect(card.querySelector("img, ul, [role=img], [aria-label]"), `${part.id}: ${card.querySelector("h3")!.textContent}`).not.toBeNull();
      }
    }
    for (const img of container.querySelectorAll("img[src*='docs']")) expect(img.getAttribute("alt")).not.toBe("");
    // 11 of the 12 Build/Run/Deliver cards are recordings; captions stays a still screen
    const clips = parts.slice(0, 3).flatMap((p) => Array.from(p.querySelectorAll("video")));
    expect(clips).toHaveLength(11);
    for (const v of clips) {
      expect(v.getAttribute("aria-label"), v.getAttribute("src")!).toBeTruthy();
      expect(v.muted && v.loop && v.hasAttribute("playsinline")).toBe(true);
      expect(v.getAttribute("poster")).toMatch(/^\/media\/features\/.+\.jpg$/);
      readFileSync(`public${v.getAttribute("src")}`);
    }
    expect(parts[3].querySelector("video")).toBeNull();
  });

  it("every /features card links to the guide for it", async () => {
    const { default: Page } = await LOAD.features!();
    const { container } = render(<Page />);
    const links = Array.from(container.querySelectorAll<HTMLAnchorElement>("[data-bento-card] a"));
    expect(links.length).toBeGreaterThanOrEqual(16);
    for (const a of links) {
      const href = a.getAttribute("href")!;
      expect(href, a.textContent!).toMatch(/^\/docs\//);
      readFileSync(`content/docs/(using)/${href.slice("/docs/".length)}.mdx`);
    }
  });

  it("/features lists Own on its own band and Also as cards, and names every chat app and storage logo", async () => {
    const { default: Page } = await LOAD.features!();
    render(<Page />);
    const own = screen.getByRole("heading", { name: "Yours to run and keep", level: 2 }).closest("section")!;
    expect(within(own).getAllByRole("heading", { level: 3 })).toHaveLength(6);
    expect(own.querySelectorAll("[data-slot=item-icon] svg")).toHaveLength(6);
    expect(own.style.background).not.toBe("");
    for (const store of ["Mac", "Windows", "Hostinger", "Hetzner", "Cloudflare R2", "AWS S3", "DigitalOcean Spaces", "Backblaze B2", "MinIO", "GitHub", "Anthropic", "ChatGPT", "Google", "OpenRouter"]) expect(within(own).getByRole("img", { name: store })).toBeInTheDocument();
    expect(within(own).getByText(/OpenRouter/)).toBeInTheDocument();
    expect(within(own).getByText(/ChatGPT plan/)).toBeInTheDocument();
    for (const chip of ["Approve", "Send Back", "Time Limit"]) expect(within(own).getByText(chip)).toBeInTheDocument();
    // Chowderr 2026-12-09: team members and teams show people, not one person icon
    const team = within(own).getByRole("heading", { name: "Team members and teams" }).closest("li")!;
    expect(within(team).getByText("Video team")).toBeInTheDocument();
    expect(within(team).getByText("Social team")).toBeInTheDocument();
    expect(within(team).getAllByText(/^[A-Z]{2}$/).length).toBeGreaterThanOrEqual(5);
    const also = screen.getByRole("heading", { name: "Also in takewon", level: 2 }).closest("section")!;
    expect(within(also).getAllByRole("heading", { level: 3 })).toHaveLength(4);
    for (const app of ["Slack", "Discord", "Microsoft Teams", "Telegram"]) expect(within(also).getByRole("img", { name: app })).toBeInTheDocument();
    // Chowderr 2026-12-09: "it has no icons for files or version"
    expect(within(also).getByText("Version 1")).toBeInTheDocument();
    expect(within(also).getByText("Version 2")).toBeInTheDocument();
  });

  it("/how-it-works walks one recording through five steps, each with its recording, then the walkthrough", async () => {
    const { default: Page } = await LOAD["how-it-works"]!();
    const { container } = render(<Page />);
    const steps = container.querySelectorAll(".uc-job");
    expect(steps).toHaveLength(5);
    steps.forEach((s) => expect(s.querySelector("video")).not.toBeNull());
    expect(container.querySelector("#how-it-works")).not.toBeNull();
  });

  // laid out like n8n's MCP page: the old way, now, rows, connect steps, flow, questions
  // Chowderr 2026-12-09: rebuilt from registry components (Magic UI Animated Beam, Vercel AI Elements)
  it("/ai-apps has the apps flow, the old way, an example chat, every tool group and its own questions", async () => {
    const { default: Page } = await LOAD["ai-apps"]!();
    render(<Page />);
    expect(screen.getByRole("link", { name: "View the Setup Guide" })).toHaveAttribute("href", "/docs/ai-apps");
    const flow = screen.getByRole("group", { name: /connect to takewon/ });
    for (const app of ["Claude", "ChatGPT", "Cursor", "Claude Code", "n8n", "Uploads", "Review"]) expect(within(flow).getByRole("img", { name: app })).toBeInTheDocument();
    const before = document.getElementById("before")!;
    expect(within(before).getAllByRole("heading", { level: 3 })).toHaveLength(3);
    // each gap is shown as a picture of it, not a box with an icon (Chowderr 2026-12-09)
    for (const name of [/same cuts again by hand/, /can't see your uploads/, /every cut on every video spends tokens/]) expect(within(before).getByRole("img", { name })).toBeInTheDocument();
    const chat = screen.getByRole("group", { name: /A chat in Claude/ });
    expect(within(chat).getByText("Run my captions automation on my latest upload.")).toBeInTheDocument();
    expect(within(chat).getByText("Awaiting Approval")).toBeInTheDocument();
    // the tools show one group at a time, like a panel in an app (Chowderr 2026-12-09)
    const groups = screen.getByRole("tablist", { name: "Tool groups" });
    expect(within(groups).getAllByRole("tab").map((t) => t.textContent)).toEqual(MCP_TOOLS.map((t) => `${t.group}${t.items.length}`));
    for (const t of MCP_TOOLS) {
      fireEvent.mouseDown(within(groups).getByRole("tab", { name: new RegExp(`^${t.group}`) }));
      expect(within(screen.getByRole("list", { name: t.group })).getAllByRole("listitem")).toHaveLength(t.items.length);
    }
    expect(screen.getByText("Do I need an API key?")).toBeInTheDocument();
    expect(screen.queryByRole("region", { name: "More about takewon" })).toBeNull();
  });

  it("/ai-apps example chat runs only after the visitor says yes, and nothing runs on no", async () => {
    const { AskDemo } = await import("@/components/product/AskDemo");
    render(<AskDemo />);
    fireEvent.click(screen.getByRole("button", { name: "Run it" }));
    expect(screen.getByText("You said yes, so takewon started the run.")).toBeInTheDocument();
    await waitFor(() => expect(screen.getByText(/It made 3 clips/)).toBeInTheDocument(), { timeout: 4000 });
    fireEvent.click(screen.getByRole("button", { name: "Start over" }));
    fireEvent.click(screen.getByRole("button", { name: "No" }));
    expect(screen.getByText("You said no, so nothing ran.")).toBeInTheDocument();
    expect(screen.queryByText(/It made 3 clips/)).toBeNull();
  });

  it("/ai-apps chat finishes the run it started, then plays on only while it is on screen", async () => {
    const { AskDemo } = await import("@/components/product/AskDemo");
    vi.useFakeTimers();
    try {
      render(<AskDemo />);
      fireEvent.click(screen.getByRole("button", { name: "Run it" }));
      // off screen it does not play by itself, so nothing more appears on its own
      await vi.advanceTimersByTimeAsync(20000);
      expect(screen.getByText(/It made 3 clips/)).toBeInTheDocument();
      expect(screen.queryByText(/Is anything else waiting/)).toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it("/ai-apps chat clips are the real videos and play by themselves", async () => {
    const { AskDemo } = await import("@/components/product/AskDemo");
    render(<AskDemo />);
    fireEvent.click(screen.getByRole("button", { name: "Run it" }));
    await waitFor(() => expect(screen.getByText(/It made 3 clips/)).toBeInTheDocument(), { timeout: 4000 });
    const clip = screen.getByLabelText("Crew interview clip 1.mp4") as HTMLVideoElement;
    expect(clip).toHaveAttribute("src", "/media/split/tiktok.mp4");
    expect(clip.autoplay).toBe(true);
    expect(clip.muted).toBe(true);
    expect(screen.queryByRole("button", { name: /Play Crew interview/ })).toBeNull();
  });

  it("/ai-apps shows one app's connect steps at a time, from the same list the docs use", async () => {
    const { default: Page } = await LOAD["ai-apps"]!();
    render(<Page />);
    const tabs = screen.getByRole("tablist", { name: "Connect an app" });
    const connect = tabs.closest<HTMLElement>("[data-slot=tabs]")!;
    expect(within(tabs).getAllByRole("tab").map((t) => t.textContent)).toEqual(MCP_CONNECT.map((c) => c.app));
    expect(within(connect).getByRole("tabpanel")).toHaveTextContent(MCP_CONNECT[0]!.steps[0]!);
    expect(within(within(connect).getByRole("tabpanel")).getByText(MCP_URL)).toBeInTheDocument();
    expect(within(within(connect).getByRole("tabpanel")).getByRole("button", { name: "Copy the address" })).toBeInTheDocument();
    fireEvent.mouseDown(within(tabs).getByRole("tab", { name: "n8n" }));
    expect(within(tabs).getByRole("tab", { name: "n8n" })).toHaveAttribute("aria-selected", "true");
    expect(within(connect).getByRole("tabpanel")).toHaveTextContent("MCP Client Tool");
    fireEvent.keyDown(within(tabs).getByRole("tab", { name: "n8n" }), { key: "ArrowRight" });
    await waitFor(() => expect(within(tabs).getByRole("tab", { name: "Other apps" })).toHaveAttribute("aria-selected", "true"));
    // Cursor, VS Code and Claude Code each have their own steps (Chowderr 2026-12-09)
    for (const app of ["Claude Code", "Cursor", "VS Code"]) expect(within(tabs).getByRole("tab", { name: app })).toBeInTheDocument();
    fireEvent.mouseDown(within(tabs).getByRole("tab", { name: "Claude Code" }));
    expect(within(within(connect).getByRole("tabpanel")).getByText(`claude mcp add --transport http takewon ${MCP_URL}`)).toBeInTheDocument();
  });

  it("/install links the three install guides, shows where it runs and what the desktop app does, and never says no server is needed", async () => {
    const { default: Page } = await LOAD.install!();
    const { container } = render(<Page />);
    for (const href of ["/docs/self-hosting/install", "/docs/self-hosting/install-server", "/docs/self-hosting/install-with-ai"]) expect(container.querySelector(`a[href="${href}"]`), href).not.toBeNull();
    expect(container.querySelectorAll(".pp-where li")).toHaveLength(2);
    expect(container.querySelectorAll(".pp-flow li")).toHaveLength(5);
    expect(container.textContent).not.toMatch(/no server (required|needed)/i);
    expect(container.textContent).toContain("must be on for automations to run");
  });

  it("keep their phone-only rules out of the desktop styles", () => {
    const css = readFileSync("src/app/globals.css", "utf8");
    const at = css.indexOf("/* ---------- Product pages");
    expect(at).toBeGreaterThan(0);
    expect(at).toBeLessThan(css.indexOf("/* ---------- Phones: a layout made for the phone"));
  });
});
