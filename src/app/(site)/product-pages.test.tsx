import { siteFile } from "@/test/site-file";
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
const LOAD: Record<string, () => Promise<{ default: () => React.JSX.Element | Promise<React.JSX.Element> }>> = {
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
    ["install", "Install takewon", "Install on Your Computer"],
  ])("/%s has its headline, its place in the menu, and the beta form", async (dir, h1, label) => {
    const { default: Page } = await LOAD[dir]!();
    const { container } = render(await Page());
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(h1);
    expect(screen.getByRole("navigation", { name: "Breadcrumb" })).toHaveTextContent(`Product/${label}`);
    expect(container.querySelector(".uc-eyebrow, .pp-more-grid")).toBeNull();
    expect(container.querySelector("#early")).not.toBeNull();
  });

  // Chowderr 2026-12-02: "Did you look at n8n pages?" Features follows n8n's Build, Run and Govern parts.
  // Chowderr 2026-12-09: the AI Apps way on every Product page: each part is a row of features and one
  // large recording of the chosen one, playing by itself, with no cards and no empty space.
  it("/features has Build, Run and Deliver as tabs, each feature one large recording of the app", async () => {
    const { default: Page } = await LOAD.features!();
    const { container } = render(<Page />);
    const parts = Array.from(container.querySelectorAll<HTMLElement>("section[data-feature-tabs]"));
    expect(parts.map((p) => p.id)).toEqual(["build", "run", "deliver"]);
    expect(container.querySelector("[data-bento-card]")).toBeNull();
    for (const part of parts) {
      const title = part.querySelector("h2")!.textContent!;
      expect(within(screen.getByRole("tablist", { name: title })).getAllByRole("tab"), part.id).toHaveLength(4);
      expect(part.querySelectorAll("[role=tabpanel]"), part.id).toHaveLength(4);
    }
    for (const img of container.querySelectorAll("img[src*='docs']")) expect(img.getAttribute("alt")).not.toBe("");
    // 11 of the 12 features are recordings; captions stays a still screen
    const clips = parts.flatMap((p) => Array.from(p.querySelectorAll("video")));
    expect(clips).toHaveLength(11);
    for (const v of clips) {
      expect(v.getAttribute("aria-label"), v.getAttribute("src")!).toBeTruthy();
      expect(v.muted && v.hasAttribute("playsinline")).toBe(true);
      expect(v.getAttribute("poster")).toMatch(/^\/media\/features\/.+\.jpg$/);
      readFileSync(siteFile(v.getAttribute("src")!));
    }
  });

  it("every /features feature links to the guide for it", async () => {
    const { default: Page } = await LOAD.features!();
    const { container } = render(<Page />);
    const links = Array.from(container.querySelectorAll<HTMLAnchorElement>("section[data-feature-tabs] [role=tabpanel] a"));
    expect(links).toHaveLength(12);
    for (const a of links) {
      const href = a.getAttribute("href")!;
      expect(href, a.textContent!).toMatch(/^\/docs\//);
      readFileSync(`content/docs/(using)/${href.slice("/docs/".length)}.mdx`);
    }
  });

  it("/features lists Own on its own band and Also as items, and names every chat app and storage logo", async () => {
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

  // Chowderr 2026-12-09: "The how it works page is very bland and lacking."
  it("/how-it-works shows where recordings come from and go, the old way as scenes, five steps with the app's recordings, and where AI is used", async () => {
    const { default: Page } = await LOAD["how-it-works"]!();
    const { container } = render(<Page />);
    const flow = screen.getByRole("group", { name: /Recordings come in from/ });
    for (const name of ["Upload", "Zoom", "Google Meet", "Microsoft Teams", "Dropbox", "TikTok", "Instagram", "YouTube", "LinkedIn", "Facebook"]) expect(within(flow).getByRole("img", { name })).toBeInTheDocument();
    // the old way is shown as small scenes, like on AI Apps (Chowderr 2026-12-10)
    const before = screen.getByRole("heading", { name: /same job again/, level: 2 }).closest("section")!;
    for (const name of [/exported by hand four times/, /run through AI again/, /nobody knows which one was approved/]) expect(within(before).getByRole("img", { name })).toBeInTheDocument();
    // five steps as pill tabs, each with the app's own recording
    const steps = screen.getByRole("tablist", { name: "With takewon, you set it up once" });
    expect(within(steps).getAllByRole("tab")).toHaveLength(5);
    const part = container.querySelector("section#steps[data-feature-tabs]")!;
    expect(part.querySelectorAll("video")).toHaveLength(5);
    for (const v of Array.from(part.querySelectorAll("video"))) expect(v.getAttribute("poster")).toMatch(/^\/media\/features\/.+\.jpg$/);
    const ai = screen.getByRole("heading", { name: "AI builds it once. Plain editing runs it.", level: 2 }).closest("section")!;
    expect(within(ai).getByText("Uses AI")).toBeInTheDocument();
    expect(within(ai).getByText("No AI")).toBeInTheDocument();
    const [once, every] = Array.from(ai.querySelectorAll("ol"));
    expect(once.children.length).toBe(every.children.length);
    // the home page's scroll scene is not repeated here
    expect(container.querySelector("#how-it-works")).toBeNull();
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

  it("/install offers every desktop installer of the newest release, the three ways to install and what it needs", async () => {
    const fetch = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(JSON.stringify({ version: "0.1.213", pub_date: "2026-12-08T06:25:16.174Z" })));
    const { default: Page } = await LOAD.install!();
    const { container } = render(await Page());
    fetch.mockRestore();
    const downloads = screen.getByRole("list", { name: "Downloads" });
    const hrefs = within(downloads).getAllByRole("link").map((a) => a.getAttribute("href"));
    expect(hrefs).toHaveLength(7);
    for (const file of ["Takewon_0.1.213_aarch64.dmg", "Takewon_0.1.213_x64.dmg", "Takewon_0.1.213_x64-setup.exe", "Takewon_0.1.213_x64_en-US.msi", "Takewon_0.1.213_amd64.AppImage", "Takewon_0.1.213_amd64.deb", "Takewon-0.1.213-1.x86_64.rpm"])
      expect(hrefs).toContain(`https://github.com/hamchowderr/takewon/releases/download/desktop-v0.1.213/${file}`);
    expect(container).toHaveTextContent("Version 0.1.213 · December 8, 2026");
    expect(within(screen.getByRole("tablist", { name: "Ways to install" })).getAllByRole("tab").map((t) => t.getAttribute("aria-label"))).toEqual(["Desktop app", "A server you own", "Your AI agent"]);
    expect(screen.getByRole("list", { name: "What the desktop app does" }).querySelectorAll("li")).toHaveLength(5);
    // Chowderr 2026-12-10: the AI Apps way: each need is a pill on top, with its picture, words and guide link in one panel
    expect(screen.getByRole("list", { name: "The computer it needs" })).toHaveTextContent("8 GB");
    const needs = screen.getByRole("tablist", { name: "What it needs" });
    expect(within(needs).getAllByRole("tab").map((t) => t.textContent)).toEqual(["A computer that stays on", "Docker", "A storage bucket", "A key for the agent's model", "A domain"]);
    expect(container.querySelector("[data-bento-card]")).toBeNull();
    // Chowderr 2026-12-10: Mac minis, more model providers, and the editions as one table, not two cards
    expect(within(screen.getByRole("list", { name: "Computers it runs on" })).getByRole("img", { name: "Mac mini" })).toBeInTheDocument();
    for (const name of ["OpenAI", "Google Gemini", "OpenRouter", "Vercel AI Gateway"]) expect(within(screen.getByRole("list", { name: "Models that work" })).getByRole("img", { name })).toBeInTheDocument();
    const editions = screen.getByRole("table", { name: "What each edition has" });
    expect(within(editions).getAllByRole("columnheader").map((h) => h.id)).toEqual(["ed-Community", "ed-Business"]);
    expect(within(editions).getByRole("link", { name: "Download Free" })).toHaveAttribute("href", "#download");
    expect(within(editions).getByRole("link", { name: "Compare Editions" })).toHaveAttribute("href", "/pricing");
    expect(within(editions).getAllByRole("img", { name: "In Business" })).toHaveLength(11);
    expect(within(editions).getAllByRole("img", { name: "In Community" })).toHaveLength(5);
    // the hero doesn't repeat the download buttons that sit right under it
    expect(container.querySelector("section.uc-hero a[href='#download'], [data-os]")).toBeNull();
    for (const name of ["Cloudflare R2", "AWS S3", "Anthropic", "Docker"]) expect(screen.getAllByRole("img", { name }).length).toBeGreaterThan(0);
    expect(container.querySelector('a[href="/docs/self-hosting/install"]')).not.toBeNull();
    expect(container.textContent).not.toMatch(/no server (required|needed)|licence key adds/i);
    expect(container.textContent).toContain("must be on for automations to run");
  });

  it("/install falls back to the releases list when the newest release can't be read", async () => {
    const fetch = vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("offline"));
    const { default: Page } = await LOAD.install!();
    render(await Page());
    fetch.mockRestore();
    const links = within(screen.getByRole("list", { name: "Downloads" })).getAllByRole("link");
    expect(links).toHaveLength(3);
    for (const a of links) expect(a).toHaveAttribute("href", "https://github.com/hamchowderr/takewon/releases/latest");
  });

  it("/install shows each way to install on its own tab: the server commands and the agent prompts", async () => {
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("offline"));
    const { default: Page } = await LOAD.install!();
    render(await Page());
    vi.restoreAllMocks();
    const tabs = screen.getByRole("tablist", { name: "Ways to install" });
    fireEvent.mouseDown(within(tabs).getByRole("tab", { name: "Your AI agent" }));
    expect(screen.getByRole("button", { name: "Copy the prompt" })).toBeInTheDocument();
    expect(screen.getByText(/Install takewon on this computer/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Read the agent guide" })).toHaveAttribute("href", "/docs/self-hosting/install-with-ai");
    fireEvent.mouseDown(within(tabs).getByRole("tab", { name: "A server you own" }));
    expect(screen.getByRole("link", { name: "Read the server guide" })).toHaveAttribute("href", "/docs/self-hosting/install-server");
  });

  it("keep their phone-only rules out of the desktop styles", () => {
    const css = readFileSync("src/app/globals.css", "utf8");
    const at = css.indexOf("/* ---------- Product pages");
    expect(at).toBeGreaterThan(0);
    expect(at).toBeLessThan(css.indexOf("/* ---------- Phones: a layout made for the phone"));
  });
});
