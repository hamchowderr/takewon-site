import { expect, test } from "@playwright/test";

test("the banner says closed beta and stays on one or two lines", async ({ page }) => {
  await page.goto("/");
  const banner = page.locator(".announce");
  await expect(banner).toContainText("Closed beta · Free while it’s in beta · Hosted for you");
  await expect(banner).not.toContainText(/beta is open/i);
  const { height } = (await banner.boundingBox())!;
  expect(height).toBeLessThan(64);
});
