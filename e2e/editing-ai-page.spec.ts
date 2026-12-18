import { expect, test } from "@playwright/test";

// Chowderr 2026-12-10 10:04 PM: no panel with empty space, on every use case page
test("each edit fills its panel beside the card", async ({ page, isMobile }) => {
  test.skip(isMobile, "on a phone the card sits under the media");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/use-cases/local-ai");
  const tabs = page.locator("#edits .hb-wa2-tab");
  await expect(tabs).toHaveCount(5);
  for (let i = 0; i < 5; i++) {
    await tabs.nth(i).click();
    await page.waitForTimeout(800);
    const gap = await page.evaluate(() => {
      const v = document.querySelector("#edits .hb-wa2-view")!.getBoundingClientRect();
      const z = document.querySelector("#edits .hb-wa2-view .hb-wa2-zoom")!.getBoundingClientRect();
      return Math.max(z.top - v.top, v.bottom - z.bottom);
    });
    expect(gap, `tab ${i}`).toBeLessThan(60);
  }
});

test("the talk plays with sound, and each edit shows the command it wrote", async ({ page }) => {
  await page.goto("/use-cases/local-ai");
  await page.getByRole("button", { name: /Watch with Sound/ }).first().click();
  const talk = page.getByRole("dialog", { name: /From a live talk/ }).locator("video");
  await expect(talk).toHaveAttribute("src", "/media/editing-ai/talk.mp4");
  await page.keyboard.press("Escape");
  const panel = page.locator("#edits [role=tabpanel]");
  await page.getByRole("tab", { name: /No, Red/ }).click();
  await expect(panel.locator("video").nth(0)).toHaveAttribute("src", "/media/editing-ai/chat-red.mp4");
  await expect(panel.locator("video").nth(1)).toHaveAttribute("src", "/media/editing-ai/red.mp4");
  await expect(panel).toContainText("team’s rule on caption colours");

  await expect(panel.locator("code")).toContainText("fontcolor=red");
  await page.getByRole("tab", { name: /Into an Automation/ }).click();
  await expect(panel.getByRole("list", { name: "How it runs" }).locator("li")).toHaveCount(4);
});

test("what the agent knows shows each screen from the app", async ({ page }) => {
  await page.goto("/use-cases/local-ai");
  const knows = page.locator("#knows");
  await expect(knows.locator(".hb-wa2-tab")).toHaveCount(5);
  await knows.getByRole("tab", { name: /Skills/ }).click();
  const img = knows.getByRole("img", { name: /hook-writing skill/ });
  await expect(img).toBeVisible();
  await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth), { timeout: 15_000 }).toBeGreaterThan(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBe(0);
});
