import { expect, test } from "@playwright/test";

// Chowderr 2026-12-02: every item under Product has its own page
const PAGES: [string, string, string][] = [
  ["/features", "Build it once. Every recording runs by itself.", "Features"],
  ["/how-it-works", "From a recording to clips for every feed", "How It Works"],
  ["/ai-apps", "Run takewon from inside your AI app", "Use from AI Apps"],
  ["/install", "Runs on your own computer, or on a server you own", "Install on Your Computer"],
];

for (const [path, h1] of PAGES) {
  test(`${path} shows its page and never scrolls sideways`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(h1);
    for (let y = 0; y < 40; y++) await page.mouse.wheel(0, 700);
    await expect(page.locator("#early")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  });
}

for (const [path, , label] of PAGES) {
  test(`the Product menu opens ${path}`, async ({ page, isMobile }) => {
    await page.goto("/pricing");
    if (isMobile) {
      await page.getByRole("button", { name: "Menu" }).click();
      await page.locator("#mnav").getByRole("button", { name: "Product" }).click();
      await page.locator("#mnav").getByRole("link", { name: new RegExp(`^${label}`) }).click();
    } else {
      await page.getByRole("navigation", { name: "Main" }).getByRole("button", { name: "Product" }).click();
      await page.getByRole("list", { name: "Product" }).getByRole("link", { name: new RegExp(`^${label}`) }).click();
    }
    await expect(page).toHaveURL(new RegExp(`${path}$`));
  });
}

// Chowderr 2026-12-09: the Features page showed the home page's recordings again; its cards now show
// the app's screens, and nothing overlays anything, so each picture ends above the card's words.
test("on /features every card's picture sits above its words, and the page never scrolls sideways", async ({ page }) => {
  await page.goto("/features");
  const cards = page.locator("[data-bento-card]");
  await expect(cards).toHaveCount(16);
  for (const card of await cards.all()) {
    await card.scrollIntoViewIfNeeded();
    const picture = await card.locator(":scope > div").first().boundingBox();
    const words = await card.locator("h3").boundingBox();
    const icon = await card.locator("svg.h-12").boundingBox();
    expect(picture!.y + picture!.height, (await card.locator("h3").textContent())!).toBeLessThanOrEqual(icon!.y + 1);
    expect(words!.y).toBeGreaterThan(icon!.y);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("on /ai-apps, the connect steps switch from one app to another", async ({ page }) => {
  await page.goto("/ai-apps");
  const tabs = page.getByRole("tablist", { name: "Connect an app" });
  await tabs.scrollIntoViewIfNeeded();
  await tabs.getByRole("tab", { name: "ChatGPT" }).click();
  await expect(page.getByRole("tabpanel")).toContainText("Developer mode");
});

// Chowderr 2026-12-09 chose "Play recordings in the cards": a card's recording plays while it is on
// screen and pauses when scrolled away; with reduced motion it stays still.
test("on /features a card's recording plays while on screen and pauses off screen", async ({ page }) => {
  await page.goto("/features");
  const clip = page.locator("#run video").first();
  await clip.scrollIntoViewIfNeeded();
  await expect.poll(() => clip.evaluate((v: HTMLVideoElement) => !v.paused && v.currentTime > 0), { timeout: 10_000 }).toBe(true);
  await page.locator("footer").scrollIntoViewIfNeeded();
  await expect.poll(() => clip.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
});

test.describe("with reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("on /features the card recordings stay still", async ({ page }) => {
    await page.goto("/features");
    const clip = page.locator("#run video").first();
    await clip.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1500);
    expect(await clip.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  });
});
