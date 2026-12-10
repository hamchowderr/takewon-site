import { expect, test } from "@playwright/test";

test("the beta page renders without errors or sideways scroll", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.goto("/beta");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Help build takewon.");
  await expect(page.locator("#early form.ea")).toBeVisible();
  await page.waitForTimeout(500);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBe(0);
  expect(errors).toEqual([]);
});

test("Apply for the beta brings the form into view, with no pop-up", async ({ page }) => {
  await page.goto("/beta");
  await page.getByRole("link", { name: "Apply for the Beta" }).click();
  await expect(page.locator("#early")).toBeInViewport();
  await expect(page.locator("[role=dialog]")).toHaveCount(0);
  await expect(page.getByLabel(/name/i).first()).toBeVisible();
});

test("arriving at /beta#early lands on the form", async ({ page }) => {
  await page.goto("/beta#early", { waitUntil: "load" });
  await expect(page.locator("#early h2")).toBeInViewport();
});

test("the form on the beta page takes the first step", async ({ page }) => {
  await page.goto("/beta#early");
  const form = page.locator("#early form.ea");
  await form.getByRole("button", { name: /next|continue/i }).first().click();
  // an empty first step says what is missing instead of moving on
  await expect(form.locator("[data-slot=field-error]").first()).toBeVisible();
});

test("every link on the beta page points at a real page or section", async ({ page, request }) => {
  await page.goto("/beta");
  const hrefs = await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")!));
  for (const href of new Set(hrefs)) {
    if (/^(https?|mailto):/.test(href)) continue;
    const [p, hash] = href.split("#");
    if (p) expect((await request.get(p)).status(), href).toBe(200);
    if (hash && !p) expect(await page.locator(`#${hash}`).count(), href).toBeGreaterThan(0);
  }
});

// Chowderr 2026-12-10: no pinned sideways track; the four steps sit in a row and end where their words end.
test("the steps after applying sit side by side on wide screens and stack on phones, with nothing to scroll sideways", async ({ page, isMobile }) => {
  await page.goto("/beta");
  const steps = page.getByRole("list", { name: "After you apply" }).getByRole("listitem");
  await expect(steps).toHaveCount(4);
  const first = (await steps.nth(0).boundingBox())!;
  const last = (await steps.nth(3).boundingBox())!;
  if (isMobile) expect(last.y).toBeGreaterThan(first.y);
  else expect(Math.abs(last.y - first.y)).toBeLessThan(2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("the beta page has its scroll effects: progress bar, the real app as pills over one recording, icons", async ({ page }) => {
  await page.goto("/beta");
  await expect(page.locator(".beta-progress")).toHaveCount(1);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
  await expect
    .poll(() => page.locator(".beta-progress").evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).a))
    .toBeGreaterThan(0.15);
  expect(await page.locator("#deal .beta-icon svg").count()).toBe(7);
  const now = page.locator("section#now");
  await now.getByRole("tablist").getByRole("tab").nth(3).click();
  const panel = now.getByRole("tabpanel");
  await expect(panel.locator("video")).toHaveAttribute("src", "/media/features/library.mp4");
  const p = (await panel.boundingBox())!;
  const l = (await panel.getByRole("link", { name: "Search your library" }).boundingBox())!;
  expect(p.y + p.height - (l.y + l.height)).toBeLessThanOrEqual(2);
});
