import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { COMPARE } from "@/lib/pricing";
import { CompareTable } from "./Compare";

describe("CompareTable", () => {
  it("reads as a table with one row header per feature and both columns", () => {
    render(<CompareTable />);
    const table = screen.getByRole("table");
    const cols = within(table).getAllByRole("columnheader").map((c) => c.textContent?.trim());
    expect(cols).toEqual(["Feature", "Typical clipping app", "takewon"]);
    const rows = within(table).getAllByRole("rowheader");
    expect(rows.map((r) => r.textContent?.trim())).toEqual(COMPARE.map(([k]) => k));
    for (const [k, them, us] of COMPARE) {
      const row = within(table).getByRole("rowheader", { name: k }).closest("tr") as HTMLElement;
      const cells = within(row).getAllByRole("cell");
      expect(cells[0].textContent).toContain(them);
      expect(cells[1].textContent).toContain(us);
    }
  });
});
