import { existsSync } from "node:fs";
import path from "node:path";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import PricingPage from "@/app/(site)/pricing/page";
import { COMPARE, COMPARE_TITLE, PRICING_FAQ } from "@/lib/pricing";

const norm = (s: string) => s.replace(/\s+/g, " ");

describe("pricing page", () => {
  it("shows only the editions, the comparison, the buying questions and the beta form, in that order", () => {
    const { container } = render(<PricingPage />);
    const parts = Array.from(container.querySelectorAll("[data-clip]"), (e) => e.getAttribute("data-clip"));
    expect(parts).toEqual(["Pricing", "Compare", "FAQ", "Beta"]);
  });

  it("carries every comparison row", () => {
    render(<PricingPage />);
    expect(screen.getByRole("heading", { level: 2, name: COMPARE_TITLE })).toBeInTheDocument();
    const table = screen.getByRole("heading", { level: 2, name: COMPARE_TITLE }).closest("section")!.querySelector("table")!;
    expect(table.querySelectorAll("tbody tr")).toHaveLength(COMPARE.length);
  });

  it("answers the buying questions", () => {
    const { container } = render(<PricingPage />);
    for (const f of PRICING_FAQ) expect(norm(container.textContent ?? "")).toContain(norm(f.q));
  });

  it("answers where beta testers run it in the owner's words, with no bare No", () => {
    const f = PRICING_FAQ.find((x) => x.q === "Where do beta testers run it?")!;
    expect(f.a).toMatch(/^Beta testers use the hosted edition: we run takewon for them\./);
    expect(f.a).not.toMatch(/^No\b|\bTakewon\b/);
  });

  it("has no review page of variants any more", () => {
    expect(existsSync(path.resolve(__dirname, "../../app/(site)/pricing/lab"))).toBe(false);
    expect(existsSync(path.resolve(__dirname, "Lab.tsx"))).toBe(false);
  });
});
