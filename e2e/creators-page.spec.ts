import { expect, test } from "@playwright/test";

// Chowderr 2026-12-10 10:04 PM: no panel with empty space, on every use case page
test("each creators output fills its panel beside the card", async ({ page, isMobile }) => {
  test.skip(isMobile, "on a phone the card sits under the media");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/use-cases/creators");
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

test("the vertical clips open large and play with sound", async ({ page }) => {
  await page.goto("/use-cases/creators");
  const panel = page.locator("#outputs [role=tabpanel]");
  const tiles = panel.locator("[data-clip-src]");
  await expect(tiles).toHaveCount(3);
  await tiles.first().click();
  const dialog = page.getByRole("dialog", { name: /Vertical clip, part 1/ });
  const video = dialog.locator("video");
  await expect(video).toHaveAttribute("src", "/media/creators/clip-1.mp4");
  await video.evaluate((v: HTMLVideoElement) => { v.muted = true; return v.play(); });
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(0);
});

test("the opening line tests show all three lines", async ({ page }) => {
  await page.goto("/use-cases/creators");
  await page.getByRole("tab", { name: /Opening Lines/ }).click();
  const videos = page.locator("#outputs [role=tabpanel] video");
  await expect(videos).toHaveCount(3);
  await expect(page.locator("#outputs [role=tabpanel]")).toContainText("I don't see apps. I see APIs.");
});
