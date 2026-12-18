import { expect, test } from "@playwright/test";
import { CASES } from "../src/components/sections/use-case-data";

// Chowderr 2026-12-02: every group has its own page, reached from the menu and the homepage.
// Every group page is now on the podcast page template; the hero-fit test below checks each.
test("the homepage use case links to its page", async ({ page, isMobile }) => {
  await page.goto("/");
  const link = isMobile ? page.locator("#use-cases-agencies").getByRole("link", { name: "More for Editing Agencies" }) : (await page.getByRole("tab", { name: "Editing Agencies" }).click(), page.locator("#case-panel").getByRole("link", { name: "More for Editing Agencies" }));
  await link.scrollIntoViewIfNeeded();
  await link.click();
  await expect(page).toHaveURL(/\/use-cases\/agencies$/);
});

test("the use cases hub shows each team as a pill with its recording, and links to its page", async ({ page }) => {
  await page.goto("/use-cases");
  await page.getByRole("tablist", { name: "Who it’s for" }).getByRole("tab", { name: "Recorded Sessions" }).click();
  const panel = page.locator("section#teams").getByRole("tabpanel");
  await expect(panel.locator("video")).toHaveAttribute("src", "/media/features/zoom.mp4");
  await panel.getByRole("link", { name: "More for Recorded Sessions" }).click();
  await expect(page).toHaveURL(/\/use-cases\/recorded-sessions$/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

for (const path of CASES.map((c) => `/use-cases/${c.id}`)) {
  test(`every hero word on ${path} fits on screen`, async ({ page }) => {
    if (!page.viewportSize() || page.viewportSize()!.width >= 1024) await page.setViewportSize({ width: 1920, height: 1000 });
    await page.goto(path);
    const words = page.locator(".hb-va1-w");
    await expect(words).toHaveCount(2);
    for (const word of await words.all()) {
      const box = await word.boundingBox();
      const width = page.viewportSize()!.width;
      expect(box).not.toBeNull();
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(width);
      expect(await word.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    }
  });
}
