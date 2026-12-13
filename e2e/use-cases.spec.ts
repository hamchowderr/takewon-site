import { expect, test } from "@playwright/test";
import { CASES } from "../src/components/sections/use-case-data";

// Chowderr 2026-12-02: every group has its own page, reached from the menu and the homepage
// podcasts, recorded-sessions, agencies and music use the podcast page layout, checked by the hero-fit test below
for (const c of CASES.filter((x) => x.id !== "podcasts" && x.id !== "recorded-sessions" && x.id !== "agencies" && x.id !== "music")) {
  test(`/use-cases/${c.id} shows its recordings and never scrolls sideways`, async ({ page }) => {
    await page.goto(`/use-cases/${c.id}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(c.title);
    await expect(page.locator("section#how video")).toHaveCount(4);
    for (let y = 0; y < 30; y++) await page.mouse.wheel(0, 700);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  });
}

test("the homepage use case links to its page", async ({ page, isMobile }) => {
  await page.goto("/");
  const link = isMobile ? page.locator("#use-cases-agencies").getByRole("link", { name: "More for Editing Agencies" }) : (await page.getByRole("tab", { name: "Editing Agencies" }).click(), page.locator("#case-panel").getByRole("link", { name: "More for Editing Agencies" }));
  await link.scrollIntoViewIfNeeded();
  await link.click();
  await expect(page).toHaveURL(/\/use-cases\/agencies$/);
});

// Chowderr 2026-12-10: the use case pages the AI Apps way: pills on top, one panel that ends where its words end
test("on a use case page, picking a step shows its recording and its words, with no space left under them", async ({ page }) => {
  await page.goto("/use-cases/creators");
  await page.getByRole("tablist", { name: "How takewon does it" }).getByRole("tab", { name: /Plan on a calendar/ }).click();
  const panel = page.locator("section#how").getByRole("tabpanel");
  await expect(panel.locator("video")).toHaveAttribute("src", "/media/features/calendar.mp4");
  const link = panel.getByRole("link", { name: "How the calendar works" });
  const p = (await panel.boundingBox())!;
  const l = (await link.boundingBox())!;
  expect(p.y + p.height - (l.y + l.height)).toBeLessThanOrEqual(2);
  // the week without plays out as a scene of the same steps for each recording
  const scene = page.getByRole("img", { name: /The same steps done by hand/ });
  await scene.scrollIntoViewIfNeeded();
  await expect(scene.getByText("And again next week.")).toBeVisible();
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

for (const path of ["/use-cases/podcasts", "/use-cases/recorded-sessions", "/use-cases/agencies", "/use-cases/music"]) {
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
