import { expect, test } from "@playwright/test";

// Chowderr 2026-12-10: the podcast page from the approved outline, built on one real episode
test("the podcast page loads cleanly, plays real files and never scrolls sideways", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  const missing: string[] = [];
  page.on("response", (r) => r.status() >= 400 && r.url().includes("/media/") && missing.push(r.url()));
  await page.goto("/use-cases/podcasts");
  await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName("One episode in. Everything the show needs out.");
  for (let y = 0; y < 30; y++) await page.mouse.wheel(0, 700);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  expect(missing).toEqual([]);
  // no hydration warnings from the video player
  expect(errors.filter((e) => /hydrat|did not match/i.test(e))).toEqual([]);
});

test("the episode opens up as you scroll, and plays with sound on request", async ({ page }) => {
  await page.goto("/use-cases/podcasts");
  const hero = page.locator("[data-clip=Intro]");
  await expect(hero).toHaveAttribute("data-open", "false");
  await page.evaluate(() => window.scrollTo(0, window.innerHeight * 1.6));
  await expect(hero).toHaveAttribute("data-over", "true");
  await page.getByRole("button", { name: "Watch with Sound" }).click();
  await expect(page.getByRole("dialog").locator("video")).toHaveAttribute("src", /episode-clip\.mp4$/);
});

test("each output of the episode is on its own tab", async ({ page }) => {
  await page.goto("/use-cases/podcasts");
  const tabs = page.getByRole("tablist", { name: "One episode, everything that comes out" });
  const outputs = page.locator("#outputs");
  await tabs.getByRole("tab", { name: /Speaker Clips/ }).click();
  await expect(outputs.getByText("Made by")).toContainText("Clips That Follow The Speaker");
  await tabs.getByRole("tab", { name: /Transcript/ }).click();
  await expect(outputs.getByRole("tabpanel").getByText("1:13")).toBeVisible();
});

test("the hero links to the outputs, and a ready-made opens its automation on the page", async ({ page }) => {
  await page.goto("/use-cases/podcasts");
  await page.getByRole("link", { name: "See What It Made" }).click();
  await expect(page).toHaveURL(/#outputs$/);
  const rows = page.locator("#ready-mades button[aria-haspopup='dialog']");
  await expect(rows).toHaveCount(8);
  await expect(rows.first()).toContainText("4 steps");
  await rows.first().click();
  const dialog = page.getByRole("dialog", { name: "Podcast Package" });
  const flow = dialog.getByRole("list", { name: "How it runs" }).getByRole("listitem");
  await expect(flow).toHaveCount(6);
  // the run moves down the steps by itself
  await expect(flow.nth(3)).toHaveAttribute("data-state", "running", { timeout: 6000 });
  await expect.poll(() => dialog.locator("video").evaluate((v: HTMLVideoElement) => v.currentTime > 0), { timeout: 8000 }).toBe(true);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(page).toHaveURL(/\/use-cases\/podcasts/);
});

test("a podcast question opens to its answer", async ({ page }) => {
  await page.goto("/use-cases/podcasts");
  const q = page.getByRole("button", { name: "Does it post to Spotify or YouTube?" });
  await q.scrollIntoViewIfNeeded();
  await q.click();
  await expect(q).toHaveAttribute("aria-expanded", "true");
});

// Chowderr 2026-12-10 8:08 PM and 8:55 PM: the preview plays like a video, follows the mouse, and
// shows the whole frame without hiding what the pointer is on
test("pointing at a ready-made plays what it makes in a card that follows the mouse", async ({ page, isMobile }) => {
  test.skip(isMobile, "phones show a still in each row instead");
  await page.goto("/use-cases/podcasts");
  const rows = page.locator("#ready-mades button[aria-haspopup='dialog']");
  const card = page.locator("#ready-mades .hb-we1-float");
  const box = (l: import("@playwright/test").Locator) => l.evaluate((el) => el.getBoundingClientRect().toJSON() as DOMRect);
  for (const [i, fx] of [[0, 0.2], [2, 0.5], [7, 0.3]] as const) {
    const row = rows.nth(i);
    await row.scrollIntoViewIfNeeded();
    const rb = await box(row);
    const px = rb.left + rb.width * fx;
    const py = rb.top + rb.height / 2;
    await page.mouse.move(px, py, { steps: 6 });
    const video = page.locator("#ready-mades .hb-we1-float .hb-we1-art[data-on='true'] video");
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => !v.paused && v.currentTime > 0), { timeout: 8000 }).toBe(true);
    await page.waitForTimeout(900);
    const c = await box(card);
    const list = await box(page.locator("#ready-mades .hb-we1-list"));
    expect(c.left, "card starts beside the pointer").toBeGreaterThan(px);
    expect(c.left - px, "and close to it").toBeLessThan(60);
    expect(c.right).toBeLessThanOrEqual(list.right + 1);
    expect(c.top).toBeGreaterThanOrEqual(list.top - 1);
    expect(c.bottom).toBeLessThanOrEqual(list.bottom + 1);
  }
});

// Chowderr 2026-12-10 10:04 PM: the show's corner logo was cut off; the open hero shows the whole frame
test("the open hero shows the episode's whole frame, whatever the window's shape", async ({ page }) => {
  for (const size of [{ width: 1600, height: 760 }, { width: 1280, height: 1000 }]) {
    await page.setViewportSize(size);
    await page.goto("/use-cases/podcasts");
    const hero = page.locator(".hb-va1");
    await page.evaluate(() => window.scrollTo(0, document.querySelector<HTMLElement>(".hb-va1")!.offsetHeight));
    await expect.poll(() => hero.evaluate((el) => Number(getComputedStyle(el).getPropertyValue("--hb-va1-e")))).toBeGreaterThan(0.99);
    const box = (await page.locator(".hb-va1-media").boundingBox())!;
    expect(Math.abs(box.width / box.height - 16 / 9)).toBeLessThan(0.02);
  }
});

// Chowderr 2026-12-10 10:04 PM: no panel with empty space at the bottom
test("each output's media fills its panel beside the card", async ({ page, isMobile }) => {
  test.skip(isMobile, "on a phone the card sits under the media");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/use-cases/podcasts");
  const tabs = page.locator(".hb-wa2-tab");
  for (let i = 0; i < (await tabs.count()); i++) {
    await tabs.nth(i).click();
    await page.waitForTimeout(800);
    const gap = await page.evaluate(() => {
      const v = document.querySelector(".hb-wa2-view")!.getBoundingClientRect();
      const z = document.querySelector(".hb-wa2-view .hb-wa2-zoom")!.getBoundingClientRect();
      return Math.max(z.top - v.top, v.bottom - z.bottom);
    });
    expect(gap, `tab ${i}`).toBeLessThan(60);
  }
});

test("the Where section sits on open colour, not a white box, with glass app tiles", async ({ page }) => {
  await page.goto("/use-cases/podcasts");
  const where = page.locator("[data-clip='Where']");
  await where.scrollIntoViewIfNeeded();
  const look = await where.evaluate((s) => ({
    box: getComputedStyle(s.querySelector("article")!).backgroundColor,
    field: getComputedStyle(s).backgroundImage,
    tile: getComputedStyle(s.querySelector("button")!).backdropFilter,
  }));
  expect(look.box).toBe("rgba(0, 0, 0, 0)");
  expect(look.field).toContain("radial-gradient");
  expect(look.tile).toContain("blur");
});
