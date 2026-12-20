// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { placeBox } from "./turnstile";

afterEach(() => {
  document.body.innerHTML = "";
});

describe("where the human check shows", () => {
  it("goes inside the form when the form gives it a spot", () => {
    const host = document.createElement("div");
    document.body.appendChild(host);
    const box = placeBox(host);
    expect(box.parentElement).toBe(host);
    expect(box.style.position).not.toBe("fixed");
  });

  it("falls back to a corner box with no spot", () => {
    const box = placeBox();
    expect(box.parentElement).toBe(document.body);
    expect(box.style.position).toBe("fixed");
  });
});
