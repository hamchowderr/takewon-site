import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Announce } from "./Announce";

describe("the banner above the header", () => {
  it("says the beta is closed, free and hosted for you, with nothing to install", () => {
    const { container } = render(<Announce />);
    const text = container.textContent!;
    // the hosted, free beta comes first; running your own copy is explained further in
    expect(text).toMatch(/^Closed beta · Free while it’s in beta · Hosted for you/);
    expect(text).toContain("Nothing to install");
    expect(text).not.toMatch(/beta is open|planned/i);
    expect(container.querySelector("a")!.getAttribute("href")).toBe("#early");
  });
});
