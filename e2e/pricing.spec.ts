import { expect, test } from "@playwright/test";
import { COMPARE } from "../src/lib/pricing";
import { EDITIONS } from "../src/components/pricing/Top";

const norm = (s: string) => s.replace(/\s+/g, " ");

test("pricing shows the three editions and the comparison, with the lowercase name and the owner's server wording", async ({ page }) => {
  await page.goto("/pricing");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Free while it’s in beta. We run it for you.");
  const text = norm(await page.locator("main").innerText());
  for (const line of [...EDITIONS.flatMap((e) => [e.name, e.price, e.priceNote, e.desc, ...e.items]), ...COMPARE.flat(), "Compared with a typical clipping app", "Join the Beta", "Tell Me You’re Interested"])
    expect(text, line).toContain(norm(line));
  expect(text).not.toMatch(/\bTakewon\b/);
  expect(text).not.toMatch(/no server (required|needed)|rented server|server you host|always-on/i);
  expect(text).toContain("Runs on your own computer, or on a server you own");
  expect(await page.title()).toBe("Pricing · takewon");
});

// Chowderr 2026-12-01: direction A, more detailed, with no "Also free, or coming" and no app address.
test("the editions sit side by side on a computer and stack on a phone, with the table under them", async ({ page, isMobile }) => {
  await page.goto("/pricing");
  const cards = page.locator(".pt-ed");
  await expect(cards).toHaveCount(3);
  const tops = await cards.evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().top)));
  if (isMobile) expect(new Set(tops).size).toBe(3);
  else expect(new Set(tops).size).toBe(1);
  // Chowderr 2026-12-01: like n8n, the paid plan comes last, with no price, and buyers contact us
  await expect(cards.last()).toHaveClass(/is-key/);
  await expect(cards.last().getByRole("link", { name: "Contact Us" })).toHaveAttribute("href", "mailto:support@takewon.com");
  expect(await page.locator("main").innerText()).not.toMatch(/\$\s?\d/);
  await expect(page.locator(".pt-ed").first().getByRole("link", { name: "Get the Code on GitHub" })).toHaveAttribute("href", "https://github.com/hamchowderr/takewon");
  await expect(page.getByRole("table", { name: "What each edition includes" })).toBeVisible();
  const text = await page.locator("main").innerText();
  expect(text).not.toMatch(/Also free, or coming|app\.takewon\.com|toolkit/i);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
});

test.describe("at 390 px wide", () => {
  test.use({ viewport: { width: 390, height: 844 } });
  test("the page is exactly as wide as the screen", async ({ page }) => {
    for (const path of ["/pricing"]) {
      await page.goto(path);
      // scroll through so every entrance and beam has run
      for (let y = 0; y < 40; y++) await page.mouse.wheel(0, 600);
      await page.waitForTimeout(800);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBe(390);
    }
  });
});

test("nothing scrolls the page sideways", async ({ page }) => {
  for (const path of ["/pricing"]) {
    await page.goto(path);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(over, path).toBeLessThanOrEqual(0);
  }
});

test.describe("with reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("everything shows at once", async ({ page }) => {
    await page.goto("/pricing");
    for (const sel of [".pt h1", ".pr-ticks li", ".pt-table tbody tr", ".pr-cmp-table tbody tr"]) {
      const first = page.locator(sel).first();
      await first.scrollIntoViewIfNeeded();
      await expect(first).toHaveCSS("opacity", "1");
    }
  });
});

test("/pricing keeps only the editions, the table, the comparison, the questions and the beta form", async ({ page }) => {
  await page.goto("/pricing");
  const parts = await page.locator("main [data-clip]").evaluateAll((els) => els.map((e) => e.getAttribute("data-clip")));
  expect(parts).toEqual(["Pricing", "Compare", "FAQ", "Beta"]);
  await expect(page.getByRole("tablist", { name: "What you get" })).toHaveCount(0);
});

// Chowderr 2026-12-02: a Cloud and Self-hosted switch on the table, like n8n's
test("the table switches between Cloud and Self-hosted and a link keeps the view", async ({ page }) => {
  await page.goto("/pricing");
  const table = page.getByRole("table", { name: "What each edition includes" });
  const switcher = page.getByRole("tablist", { name: "Where it runs" });
  await expect(switcher.getByRole("tab", { name: "Cloud" })).toHaveAttribute("aria-selected", "true");
  await expect(table.locator("thead th")).toHaveText(["Feature", "Hosted"]);
  await expect(table.getByRole("row", { name: /Read and change the code/ })).toContainText("Self-hosted only");
  await switcher.getByRole("tab", { name: "Self-hosted" }).click();
  await expect(page).toHaveURL(/\?view=self-hosted$/);
  await expect(table.locator("thead th")).toHaveText(["Feature", "Community", "Business"]);
  await expect(table.getByRole("row", { name: /We run it for you/ })).toContainText("Cloud only");
  await page.reload();
  await expect(switcher.getByRole("tab", { name: "Self-hosted" })).toHaveAttribute("aria-selected", "true");
  await expect(table.locator("thead th")).toHaveText(["Feature", "Community", "Business"]);
  await switcher.getByRole("tab", { name: "Self-hosted" }).focus();
  await page.keyboard.press("ArrowLeft");
  await expect(switcher.getByRole("tab", { name: "Cloud" })).toBeFocused();
  await expect(page).toHaveURL(/\/pricing$/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
});

test("the old pricing lab page is gone", async ({ page }) => {
  const res = await page.goto("/pricing/lab");
  expect(res!.status()).toBe(404);
});
