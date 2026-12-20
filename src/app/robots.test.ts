import { describe, expect, it } from "vitest";
import { isIndexable } from "./robots";

describe("isIndexable", () => {
  it("only indexes production on a chosen domain", () => {
    expect(isIndexable({ CONTEXT: "production", NEXT_PUBLIC_SITE_URL: "https://example.com" })).toBe(true);
    expect(isIndexable({ CONTEXT: "production" })).toBe(false);
    expect(isIndexable({ CONTEXT: "deploy-preview", NEXT_PUBLIC_SITE_URL: "https://example.com" })).toBe(false);
    expect(isIndexable({})).toBe(false);
  });
});
