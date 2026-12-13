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

test("every branded clip is a tile with no controls over its captions, and plays large with sound", async ({ page }) => {
  await page.goto("/use-cases/agencies");
  const tiles = page.locator("#outputs [role=tabpanel] [data-clip-src]");
  await expect(tiles).toHaveCount(10);
  await expect(page.locator("#outputs [role=tabpanel] video")).toHaveCount(0);
  await tiles.first().scrollIntoViewIfNeeded();
  await tiles.first().click();
  const dialog = page.getByRole("dialog", { name: /What's Appening Podcast, clip 1 of 5/ });
  const video = dialog.locator("video");
  await expect(video).toHaveAttribute("src", "/media/agencies/wa-clip-1.mp4");
  await video.evaluate((v: HTMLVideoElement) => { v.muted = true; return v.play(); });
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(0);
  // the controls sit under the picture, not over it
  const v = (await video.boundingBox())!;
  const bar = (await dialog.locator("media-control-bar").boundingBox())!;
  expect(bar.y).toBeGreaterThanOrEqual(v.y + v.height - 1);
  // the time bar stretches across the strip
  expect((await dialog.locator("media-time-range").boundingBox())!.width).toBeGreaterThan(v.width * 0.6);
  // the whole clip fits on screen
  expect(bar.y + bar.height).toBeLessThanOrEqual(page.viewportSize()!.height);
});
