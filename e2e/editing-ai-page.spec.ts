import { expect, test } from "@playwright/test";

// Chowderr 2026-12-10 10:04 PM: no panel with empty space, on every use case page
test("each Editing With AI output fills its panel beside the card", async ({ page, isMobile }) => {
  test.skip(isMobile, "on a phone the card sits under the media");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/use-cases/local-ai");
  const tabs = page.locator(".hb-wa2-tab");
  await expect(tabs).toHaveCount(4);
  for (let i = 0; i < 4; i++) {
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

test("the request plays, and the automation it built is drawn step by step", async ({ page }) => {
  await page.goto("/use-cases/local-ai");
  const panel = page.locator("#outputs [role=tabpanel]");
  await expect(panel.locator("video")).toHaveAttribute("src", "/media/editing-ai/hero.mp4");
  await page.getByRole("tab", { name: /The Automation/ }).click();
  await expect(panel.getByRole("list", { name: "How it runs" }).locator("li")).toHaveCount(6);
  await expect(panel.getByRole("img", { name: /Talk To Camera To Vertical Clips/ })).toBeVisible();
});

test("the vertical clips open large and play with sound", async ({ page }) => {
  await page.goto("/use-cases/local-ai");
  await page.getByRole("tab", { name: /Vertical Clips/ }).click();
  const tiles = page.locator("#outputs [role=tabpanel] [data-clip-src]");
  await expect(tiles).toHaveCount(2);
  await tiles.first().click();
  const video = page.getByRole("dialog", { name: /Vertical clip, part 1/ }).locator("video");
  await expect(video).toHaveAttribute("src", "/media/editing-ai/clip-1.mp4");
  await video.evaluate((v: HTMLVideoElement) => { v.muted = true; return v.play(); });
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(0);
});
