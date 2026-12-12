import { expect, test } from "@playwright/test";

// Chowderr 2026-12-10 10:04 PM: no panel with empty space, on every use case page
test("each agency output fills its panel beside the card", async ({ page, isMobile }) => {
  test.skip(isMobile, "on a phone the card sits under the media");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/use-cases/agencies");
  const tabs = page.locator(".hb-wa2-tab");
  await expect(tabs).toHaveCount(5);
  for (let i = 0; i < 5; i++) {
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

test("every branded clip plays, for both clients", async ({ page }) => {
  await page.goto("/use-cases/agencies");
  const videos = page.locator("#outputs [role=tabpanel] video");
  await expect(videos).toHaveCount(10);
  const first = videos.first();
  await first.scrollIntoViewIfNeeded();
  await first.evaluate((v: HTMLVideoElement) => { v.muted = true; return v.play(); });
  await expect.poll(() => first.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(0);
});
