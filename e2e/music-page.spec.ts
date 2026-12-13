import { expect, test } from "@playwright/test";

// Chowderr 2026-12-10 10:04 PM: no panel with empty space, on every use case page
test("each music output fills its panel beside the card", async ({ page, isMobile }) => {
  test.skip(isMobile, "on a phone the card sits under the media");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/use-cases/music");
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

// "I Just" has no explicit words, so every teaser plays (Chowderr 2026-12-12)
test("the release video and the teasers play with sound, the teasers large", async ({ page }) => {
  await page.goto("/use-cases/music");
  const panel = page.locator("#outputs [role=tabpanel]");
  const release = panel.locator("video").first();
  await expect(release).toHaveAttribute("src", "/media/music/release.mp4");
  await release.scrollIntoViewIfNeeded();
  await release.evaluate((v: HTMLVideoElement) => { v.muted = true; return v.play(); });
  await expect.poll(() => release.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(0);

  await page.getByRole("tab", { name: /Song Teasers/ }).click();
  const tiles = panel.locator("[data-clip-src]");
  await expect(tiles).toHaveCount(3);
  await tiles.first().click();
  const dialog = page.getByRole("dialog", { name: /Teaser 1 of 3/ });
  const video = dialog.locator("video");
  await expect(video).toHaveAttribute("src", "/media/music/teaser-1.mp4");
  const v = (await video.boundingBox())!;
  const bar = (await dialog.locator("media-control-bar").boundingBox())!;
  expect(bar.y).toBeGreaterThanOrEqual(v.y + v.height - 1);
  expect(bar.y + bar.height).toBeLessThanOrEqual(page.viewportSize()!.height);
});

test("the Canvas loops play by themselves, muted", async ({ page }) => {
  await page.goto("/use-cases/music");
  await page.getByRole("tab", { name: /Spotify Canvas/ }).click();
  const loops = page.locator("#outputs [role=tabpanel] video");
  await expect(loops).toHaveCount(2);
  await loops.first().scrollIntoViewIfNeeded();
  for (const i of [0, 1]) {
    await expect(loops.nth(i)).toHaveJSProperty("muted", true);
    await expect.poll(() => loops.nth(i).evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(0);
  }
});
