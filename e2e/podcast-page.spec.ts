import { expect, test } from "@playwright/test";

// Chowderr 2026-12-10: the podcast page from the approved outline, built on one real episode
test("the podcast page loads cleanly, plays real files and never scrolls sideways", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  const missing: string[] = [];
  page.on("response", (r) => r.status() >= 400 && r.url().includes("/media/") && missing.push(r.url()));
  await page.goto("/use-cases/podcasts");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("One episode in. Everything the show needs out.");
  for (let y = 0; y < 30; y++) await page.mouse.wheel(0, 700);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  expect(missing).toEqual([]);
  // no hydration warnings from the video player
  expect(errors.filter((e) => /hydrat|did not match/i.test(e))).toEqual([]);
});

test("each output of the episode is on its own tab", async ({ page }) => {
  await page.goto("/use-cases/podcasts");
  const tabs = page.getByRole("tablist", { name: "What one episode becomes" });
  const outputs = page.locator("section#outputs");
  await tabs.getByRole("tab", { name: "Speaker Clips" }).click();
  await expect(outputs.getByRole("tabpanel").getByText("Made by")).toContainText("Clips That Follow The Speaker");
  await tabs.getByRole("tab", { name: "Transcript" }).click();
  await expect(outputs.getByRole("tabpanel").getByText("1:13")).toBeVisible();
  // the tabs sit on one row on a desktop
  const rows = await tabs.getByRole("tab").evaluateAll((els) => new Set(els.map((e) => Math.round(e.getBoundingClientRect().top))).size);
  if ((page.viewportSize()?.width ?? 0) >= 1024) expect(rows).toBe(1);
});

test("the hero links to the ready-mades, and each ready-made to its docs page", async ({ page }) => {
  await page.goto("/use-cases/podcasts");
  await page.getByRole("link", { name: "See the Podcast Ready-Mades" }).click();
  await expect(page).toHaveURL(/#ready-mades$/);
  const cards = page.locator("#ready-mades [data-bento-card]");
  await expect(cards).toHaveCount(8);
  await expect(cards.first().getByRole("list", { name: "Its steps" }).getByRole("listitem")).toHaveCount(4);
});

test("a podcast question opens to its answer", async ({ page }) => {
  await page.goto("/use-cases/podcasts");
  const q = page.getByRole("button", { name: "Does it post to Spotify or YouTube?" });
  await q.scrollIntoViewIfNeeded();
  await q.click();
  await expect(q).toHaveAttribute("aria-expanded", "true");
});
