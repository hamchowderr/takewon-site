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

test("the hero links to the outputs, and each ready-made to its docs page", async ({ page }) => {
  await page.goto("/use-cases/podcasts");
  await page.getByRole("link", { name: "See What It Made" }).click();
  await expect(page).toHaveURL(/#outputs$/);
  const rows = page.locator("#ready-mades a[href^='/docs/']");
  await expect(rows).toHaveCount(8);
  await expect(rows.first()).toContainText("4 steps");
});

test("a podcast question opens to its answer", async ({ page }) => {
  await page.goto("/use-cases/podcasts");
  const q = page.getByRole("button", { name: "Does it post to Spotify or YouTube?" });
  await q.scrollIntoViewIfNeeded();
  await q.click();
  await expect(q).toHaveAttribute("aria-expanded", "true");
});
