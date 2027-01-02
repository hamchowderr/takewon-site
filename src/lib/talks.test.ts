import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { TALKS } from "./contact";
import { TALKS_LIST } from "./talks";

/**
 * Chowderr's rule (2026-12-02): the talk pages are his HTML exactly, byte for byte, until he sends a
 * new file or approves a text fix (2027-01-01: speaker title, company sentence, link order). Replacing a
 * talk means replacing its file and its checksum here, nothing else.
 */
const CHECKSUMS: Record<string, string> = {
  summit: "cc7ce47002b801ad5e8f915b05bf8ab81a229ae127e0e6282509b4c14deb1fd8",
  kinn: "b97b44c7d04993fdf62e72eb86dffd2b1468ffb03c9d929235abf7bbd059c0bd",
};

describe("talks", () => {
  it.each(TALKS_LIST.map((t) => t.id))("serves %s exactly as given", (id) => {
    const file = readFileSync(path.join(process.cwd(), "public", "talks", `${id}.html`));
    expect(createHash("sha256").update(file).digest("hex")).toBe(CHECKSUMS[id]);
  });

  it("links every talk to its page on the site", () => {
    expect(Object.values(TALKS)).toEqual(TALKS_LIST.map((t) => `/talks/${t.id}`));
  });
});
