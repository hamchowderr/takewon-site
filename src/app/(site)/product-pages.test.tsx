import { readFileSync } from "node:fs";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MENU } from "@/components/menu";
import { MCP_CONNECT, MCP_TOOLS } from "@/lib/mcp-tools";
import sitemap from "../sitemap";

vi.mock("next/navigation", () => ({ usePathname: () => "/", useRouter: () => ({ push: vi.fn() }), useSearchParams: () => new URLSearchParams() }));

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

  // Chowderr 2026-12-02: "Did you look at n8n pages?" Features follows n8n's Build, Run and Govern parts
  it("/features has Build, Run, Deliver and Own parts, each listing what it does with a recording", async () => {
    const { default: Page } = await LOAD.features!();
    const { container } = render(<Page />);
    expect(Array.from(container.querySelectorAll(".fp-label")).map((l) => l.textContent)).toEqual(["Build", "Run", "Deliver", "Own"]);
    for (const part of container.querySelectorAll("section.fp")) {
      expect(part.querySelectorAll(".fp-list button").length, part.id).toBeGreaterThanOrEqual(4);
      expect(part.querySelector(".fp-stage video"), part.id).not.toBeNull();
    }
  });

  it("/features lists Own on its own band and Also as open items, and names every chat app and storage logo", async () => {
    const { default: Page } = await LOAD.features!();
    render(<Page />);
    const own = screen.getByRole("heading", { name: "Yours to run and keep", level: 2 }).closest("section")!;
    expect(within(own).getAllByRole("heading", { level: 3 })).toHaveLength(6);
    expect(own.querySelectorAll("[data-slot=item-icon] svg")).toHaveLength(6);
    expect(own.style.background).not.toBe("");
    for (const store of ["Mac", "Windows", "Hostinger", "Hetzner", "Cloudflare R2", "AWS S3", "DigitalOcean Spaces", "Backblaze B2", "MinIO", "GitHub", "Anthropic", "ChatGPT", "Google", "OpenRouter"]) expect(within(own).getByRole("img", { name: store })).toBeInTheDocument();
    expect(within(own).queryByText("Client review")).toBeNull();
    expect(within(own).queryByText("Started from anywhere")).toBeNull();
    expect(within(own).getByText(/OpenRouter/)).toBeInTheDocument();
    expect(within(own).getByText(/ChatGPT plan/)).toBeInTheDocument();
    expect(within(own).queryByText(/runs on your Anthropic key/)).toBeNull();
    for (const chip of ["Approve", "Send Back", "Time Limit"]) expect(within(own).getByText(chip)).toBeInTheDocument();
    const also = screen.getByRole("heading", { name: "Also in takewon", level: 2 }).closest("section")!;
    expect(within(also).getAllByRole("heading", { level: 3 })).toHaveLength(4);
    for (const app of ["Slack", "Discord", "Microsoft Teams", "Telegram"]) expect(within(also).getByRole("img", { name: app })).toBeInTheDocument();
  });

  it("picking an item in a part shows its words and its recording", async () => {
    const { default: Page } = await LOAD.features!();
    const { container } = render(<Page />);
    const build = container.querySelector("#build")!;
    const item = within(build as HTMLElement).getByRole("button", { name: "Your brand, set once" });
    expect(item).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(item);
    expect(item).toHaveAttribute("aria-expanded", "true");
    expect(build.querySelector(".fp-stage video")!.getAttribute("src")).toBe("/media/features/brand.mp4");
    expect(within(build as HTMLElement).getByRole("button", { name: "Start from a ready-made automation" })).toHaveAttribute("aria-expanded", "false");
  });

  // Chowderr 2026-12-09: "The how it works page is very bland and lacking."
  it("/how-it-works shows where recordings come from and go, the old way, five steps with the app's screens, and where AI is used", async () => {
    const { default: Page } = await LOAD["how-it-works"]!();
    const { container } = render(<Page />);
    const flow = screen.getByRole("group", { name: /Recordings come in from/ });
    for (const name of ["Upload", "Zoom", "Google Meet", "Microsoft Teams", "Dropbox", "TikTok", "Instagram", "YouTube", "LinkedIn", "Facebook"]) expect(within(flow).getByRole("img", { name })).toBeInTheDocument();
    const before = screen.getByRole("heading", { name: /same job again/, level: 2 }).closest("section")!;
    expect(before.querySelectorAll("[data-feature-item] svg")).toHaveLength(3);
    const steps = screen.getByRole("tablist", { name: "The steps" });
    expect(within(steps).getAllByRole("tab")).toHaveLength(5);
    expect(screen.getByRole("img", { name: /The Library page/ })).toBeInTheDocument();
    const ai = screen.getByRole("heading", { name: "AI builds it once. Plain editing runs it.", level: 2 }).closest("section")!;
    expect(within(ai).getByText("Uses AI")).toBeInTheDocument();
    expect(within(ai).getByText("No AI")).toBeInTheDocument();
    const [once, every] = Array.from(ai.querySelectorAll("ol"));
    expect(once.children.length).toBe(every.children.length);
    // the home page's recordings and its scroll scene are not repeated here
    expect(container.querySelector("video")).toBeNull();
    expect(container.querySelector("#how-it-works")).toBeNull();
  });


  // laid out like n8n's MCP page: the old way, now, rows, connect steps, flow, questions
  it("/ai-apps has the old way, the apps, the connect steps, the flow, every tool group and its own questions", async () => {
    const { default: Page } = await LOAD["ai-apps"]!();
    const { container } = render(<Page />);
    expect(screen.getByRole("link", { name: "View the Setup Guide" })).toHaveAttribute("href", "/docs/ai-apps");
    expect(screen.getByRole("list", { name: "Works with" }).textContent).toContain("ChatGPT");
    expect(container.querySelectorAll("#before-title ~ .fp-cards li, section[aria-labelledby='before-title'] .fp-cards > li")).toHaveLength(3);
    expect(container.querySelectorAll(".pp-flow li")).toHaveLength(5);
    for (const t of MCP_TOOLS) expect(screen.getByRole("heading", { name: t.group, level: 3 })).toBeInTheDocument();
    expect(screen.getByText("Do I need an API key?")).toBeInTheDocument();
  });

  it("/ai-apps shows one app's connect steps at a time, from the same list the docs use", async () => {
    const { default: Page } = await LOAD["ai-apps"]!();
    render(<Page />);
    const tabs = screen.getByRole("tablist", { name: "Connect an app" });
    expect(within(tabs).getAllByRole("tab").map((t) => t.textContent)).toEqual(MCP_CONNECT.map((c) => c.app));
    expect(screen.getByRole("tabpanel")).toHaveTextContent(MCP_CONNECT[0]!.steps[0]!);
    fireEvent.mouseDown(within(tabs).getByRole("tab", { name: "n8n" }));
    expect(within(tabs).getByRole("tab", { name: "n8n" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("MCP Client Tool");
    fireEvent.keyDown(within(tabs).getByRole("tab", { name: "n8n" }), { key: "ArrowRight" });
    await waitFor(() => expect(within(tabs).getByRole("tab", { name: "Claude" })).toHaveAttribute("aria-selected", "true"));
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
