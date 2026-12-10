import { expect, test } from "@playwright/test";

// Chowderr 2026-12-02: every item under Product has its own page
const PAGES: [string, string, string][] = [
  ["/features", "Build it once. Every recording runs by itself.", "Features"],
  ["/how-it-works", "From a recording to clips for every feed", "How It Works"],
  ["/ai-apps", "Run takewon from inside your AI app", "Use from AI Apps"],
  ["/install", "Install takewon", "Install on Your Computer"],
];

for (const [path, h1] of PAGES) {
  test(`${path} shows its page and never scrolls sideways`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(h1);
    for (let y = 0; y < 40; y++) await page.mouse.wheel(0, 700);
    await expect(page.locator("#early")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  });
}

for (const [path, , label] of PAGES) {
  test(`the Product menu opens ${path}`, async ({ page, isMobile }) => {
    await page.goto("/pricing");
    if (isMobile) {
      await page.getByRole("button", { name: "Menu" }).click();
      await page.locator("#mnav").getByRole("button", { name: "Product" }).click();
      await page.locator("#mnav").getByRole("link", { name: new RegExp(`^${label}`) }).click();
    } else {
      await page.getByRole("navigation", { name: "Main" }).getByRole("button", { name: "Product" }).click();
      await page.getByRole("list", { name: "Product" }).getByRole("link", { name: new RegExp(`^${label}`) }).click();
    }
    await expect(page).toHaveURL(new RegExp(`${path}$`));
  });
}

// Chowderr 2026-12-09: Features works like AI Apps: one large recording per feature, playing by itself,
// moving on to the next feature when it ends, with no empty space and nothing scrolling sideways.
test("on /features each part shows one feature's recording at a time, and a click picks another", async ({ page }) => {
  await page.goto("/features");
  for (const id of ["build", "run", "deliver"]) {
    const part = page.locator(`section#${id}`);
    await part.scrollIntoViewIfNeeded();
    await expect(part.getByRole("tabpanel")).toHaveCount(1);
    const tabs = part.getByRole("tab");
    await tabs.nth(1).click();
    await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
    const panel = part.getByRole("tabpanel");
    const gap = await panel.evaluate((p) => p.getBoundingClientRect().bottom - p.querySelector("a")!.getBoundingClientRect().bottom);
    expect(gap).toBeLessThanOrEqual(2);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("on /ai-apps, the connect steps switch from one app to another", async ({ page }) => {
  await page.goto("/ai-apps");
  const tabs = page.getByRole("tablist", { name: "Connect an app" });
  await tabs.scrollIntoViewIfNeeded();
  await tabs.getByRole("tab", { name: "ChatGPT" }).click();
  await expect(page.locator("[data-slot=tabs]").filter({ has: tabs }).getByRole("tabpanel")).toContainText("Developer mode");
});

// Chowderr 2026-12-09: AI Apps is built from Vercel AI Elements; the example chat answers the visitor.
test("on /ai-apps the example chat asks first, then shows the run and its clips", async ({ page }) => {
  await page.goto("/ai-apps");
  const chat = page.getByRole("group", { name: /A chat in Claude/ });
  await chat.scrollIntoViewIfNeeded();
  await expect(chat.getByText("Awaiting Approval")).toBeVisible();
  await chat.getByRole("button", { name: "Run it" }).click();
  await expect(chat.getByText(/It made 3 clips/)).toBeVisible({ timeout: 5000 });
  await expect(chat.getByText("Completed").first()).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

// Chowderr 2026-12-09: the gaps are shown as pictures of them, with no gray boxes, and the address can be copied.
test("on /ai-apps the three gaps are pictures, and the connect address has a copy button", async ({ page }) => {
  await page.goto("/ai-apps");
  const before = page.locator("#before");
  await before.scrollIntoViewIfNeeded();
  await expect(before.getByRole("img")).toHaveCount(3);
  for (const img of await before.getByRole("img").all()) {
    expect(await img.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe("rgb(255, 255, 255)");
  }
  const tabs = page.getByRole("tablist", { name: "Connect an app" });
  await tabs.scrollIntoViewIfNeeded();
  await expect(page.locator("[data-slot=tabs]").filter({ has: tabs }).getByRole("tabpanel").getByRole("button", { name: "Copy the address" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

// Chowderr 2026-12-09: the chat plays by itself, longer, and each coding app has its own connect steps.
test("on /ai-apps the chat plays by itself through to approving the clips", async ({ page }) => {
  test.setTimeout(60_000);
  await page.goto("/ai-apps");
  const chat = page.getByRole("group", { name: /A chat in Claude/ });
  await chat.scrollIntoViewIfNeeded();
  await expect(chat.getByText(/It made 3 clips/)).toBeVisible({ timeout: 15_000 });
  await expect(chat.getByText(/Is anything else waiting for my review/)).toBeVisible({ timeout: 15_000 });
  await expect(chat.getByText(/Clips 1 and 2 are approved/)).toBeVisible({ timeout: 20_000 });
});

// Chowderr 2026-12-09 6:34 PM PT: the clips in the chat play by themselves; nobody has to click.
test("on /ai-apps the clips in the chat play by themselves", async ({ page }) => {
  await page.goto("/ai-apps");
  const chat = page.getByRole("group", { name: /A chat in Claude/ });
  await chat.scrollIntoViewIfNeeded();
  await chat.getByRole("button", { name: "Run it" }).click();
  await expect(chat.getByText(/It made 3 clips/)).toBeVisible({ timeout: 5000 });
  for (const video of await chat.locator("video[data-clip]").all()) {
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(0.3);
  }
});

// Chowderr 2026-12-09 6:35 PM PT: no empty space at the bottom of the tools panel, and no scroll bar in the chat.
test("on /ai-apps each tool group's panel ends where its tools end, and the chat shows no scroll bar", async ({ page }) => {
  await page.goto("/ai-apps");
  const tabs = page.getByRole("tablist", { name: "Tool groups" });
  await tabs.scrollIntoViewIfNeeded();
  for (const tab of await tabs.getByRole("tab").all()) {
    await tab.click();
    const panel = page.locator("[data-slot=tabs]").filter({ has: tabs }).getByRole("tabpanel");
    const gap = await panel.evaluate((p) => p.getBoundingClientRect().bottom - p.querySelector("ul")!.getBoundingClientRect().bottom);
    expect(gap).toBeLessThanOrEqual(12);
  }
  const chat = page.getByRole("group", { name: /A chat in Claude/ });
  const bars = await chat.evaluate((c) =>
    Array.from(c.querySelectorAll("*")).filter((e) => e.scrollHeight > e.clientHeight + 1 && getComputedStyle(e).overflowY !== "visible" && getComputedStyle(e).scrollbarWidth !== "none").length,
  );
  expect(bars).toBe(0);
});

test("on /ai-apps Cursor has its own connect steps and its mcp.json", async ({ page }) => {
  await page.goto("/ai-apps");
  const tabs = page.getByRole("tablist", { name: "Connect an app" });
  await tabs.scrollIntoViewIfNeeded();
  await tabs.getByRole("tab", { name: "Cursor" }).click();
  const panel = page.locator("[data-slot=tabs]").filter({ has: tabs }).getByRole("tabpanel");
  await expect(panel).toContainText("New MCP Server");
  await expect(panel).toContainText('"mcpServers"');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("on /ai-apps the takewon hub leans toward the mouse", async ({ page, isMobile }) => {
  test.skip(isMobile, "phones have no mouse");
  await page.goto("/ai-apps");
  const flow = page.getByRole("group", { name: /connect to takewon/ });
  await flow.scrollIntoViewIfNeeded();
  const box = (await flow.boundingBox())!;
  const hub = flow.locator("[data-hub]");
  const before = await hub.evaluate((el) => getComputedStyle(el).transform);
  await page.mouse.move(box.x + box.width - 10, box.y + 10, { steps: 8 });
  await expect.poll(() => hub.evaluate((el) => getComputedStyle(el).transform), { timeout: 3000 }).not.toBe(before);
});

// Chowderr 2026-12-10: the steps work like AI Apps' tool groups: pills on top, one recording, no gap below.
test("on /how-it-works, picking a step shows its recording and its words, with no space left under them", async ({ page }) => {
  await page.goto("/how-it-works");
  const steps = page.getByRole("tablist", { name: "With takewon, you set it up once" });
  await steps.getByRole("tab", { name: /Your automations run/ }).click();
  const panel = page.locator("section#steps").getByRole("tabpanel");
  await expect(panel.locator("video")).toHaveAttribute("src", "/media/features/runs.mp4");
  const link = panel.getByRole("link", { name: "Read a run" });
  await expect(link).toHaveAttribute("href", "/docs/runs");
  const p = (await panel.boundingBox())!;
  const l = (await link.boundingBox())!;
  expect(p.y + p.height - (l.y + l.height)).toBeLessThanOrEqual(2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

// Chowderr 2026-12-09: the recordings play by themselves while on screen, pause when scrolled away,
// and the next feature comes up when one ends; with reduced motion they stay still.
test("on /features a recording plays while on screen, pauses off screen, then moves on when it ends", async ({ page }) => {
  await page.goto("/features");
  const part = page.locator("section#run");
  await part.scrollIntoViewIfNeeded();
  const clip = part.getByRole("tabpanel").locator("video");
  await expect.poll(() => clip.evaluate((v: HTMLVideoElement) => !v.paused && v.currentTime > 0), { timeout: 10_000 }).toBe(true);
  await page.locator("footer").scrollIntoViewIfNeeded();
  await expect.poll(() => clip.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  await part.scrollIntoViewIfNeeded();
  await clip.evaluate((v: HTMLVideoElement) => {
    v.currentTime = Math.max(0, v.duration - 0.5);
  });
  await expect(part.getByRole("tab").nth(1)).toHaveAttribute("aria-selected", "true", { timeout: 5000 });
});

test.describe("with reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("on /features the recordings stay still", async ({ page }) => {
    await page.goto("/features");
    const clip = page.locator("section#run").getByRole("tabpanel").locator("video");
    await clip.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1500);
    expect(await clip.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  });
});

// Chowderr 2026-12-10: Install the AI Apps way: pills on top, one panel per pick, and no space left under it.
test("on /install, each need and each way to install is a pill, and its panel ends where its words end", async ({ page }) => {
  await page.goto("/install");
  const needs = page.getByRole("tablist", { name: "What it needs" });
  await needs.getByRole("tab", { name: "A storage bucket" }).click();
  const panel = page.locator("section#needs").getByRole("tabpanel");
  await expect(panel.getByRole("list", { name: "Storage that works" })).toBeVisible();
  const link = panel.getByRole("link", { name: "Storage that works" });
  const p = (await panel.boundingBox())!;
  const l = (await link.boundingBox())!;
  // the panel's own padding, and nothing more
  expect(p.y + p.height - (l.y + l.height)).toBeLessThanOrEqual(40);
  const ways = page.getByRole("tablist", { name: "Ways to install" });
  await ways.getByRole("tab", { name: "A server you own" }).click();
  const way = page.locator("[role=tabpanel][data-state=active]").filter({ has: page.getByRole("link", { name: "Read the server guide" }) });
  const w = (await way.boundingBox())!;
  const g = (await way.getByRole("link", { name: "Read the server guide" }).boundingBox())!;
  expect(w.y + w.height - (g.y + g.height)).toBeLessThanOrEqual(2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

// Chowderr 2026-12-10: the two editions' buttons sit level with each other
test("on /install, both edition buttons sit at the same height", async ({ page }) => {
  await page.goto("/install");
  const table = page.getByRole("table", { name: "What each edition has" });
  const a = (await table.getByRole("link", { name: "Download Free" }).boundingBox())!;
  const b = (await table.getByRole("link", { name: "Compare Editions" }).boundingBox())!;
  expect(Math.abs(a.y - b.y)).toBeLessThanOrEqual(1);
});
