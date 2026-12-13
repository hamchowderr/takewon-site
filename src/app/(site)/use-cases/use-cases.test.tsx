import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CASES } from "@/components/sections/use-case-data";
import { UseCaseHub } from "@/components/sections/UseCasePage";
import { generateStaticParams } from "./[id]/page";

vi.mock("next/navigation", () => ({ usePathname: () => "/use-cases/creators", useRouter: () => ({ push: () => {} }), useSearchParams: () => new URLSearchParams() }));

// Chowderr 2026-12-02: one page per group, laid out like n8n's team pages, real recordings and numbers only
describe("Use-case pages", () => {
  it("has a page for every group the homepage shows", () => {
    expect(generateStaticParams().map((p) => p.id)).toEqual(CASES.map((c) => c.id));
  });

  it("the hub lists every group", () => {
    const { container } = render(<UseCaseHub />);
    expect(within(screen.getByRole("tablist", { name: "Who it’s for" })).getAllByRole("tab").map((t) => t.textContent)).toEqual(CASES.map((c) => c.tab));
    expect(container.querySelectorAll(".mm-card")).toHaveLength(0);
    const links = screen.getAllByRole("link").filter((a) => a.getAttribute("href")?.startsWith("/use-cases/"));
    expect(links.map((a) => a.getAttribute("href"))).toEqual(CASES.map((c) => `/use-cases/${c.id}`));
  });
});
