// @vitest-environment node
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Chowderr 2027-01-01: the talk pages carry the speaker's current title and bio, the company sentence word
// for word, the full name with the nickname, and the personal site first in each link row.
const TALKS = path.resolve(__dirname, "../../public/talks");
const read = (id: string) => readFileSync(path.join(TALKS, `${id}.html`), "utf8");
const SENTENCE =
  "Otaku Solutions is a technology firm that educates, consults, and develops internal tools and automated workflows for businesses and organizations.";

function bylines(html: string): string[][] {
  return [...html.matchAll(/<div class="byline">([\s\S]*?)<\/div>/g)].map((m) =>
    [...m[1].matchAll(/href="([^"]+)"/g)].map((h) => h[1]),
  );
}

describe("talk pages: speaker", () => {
  it("the KINN talk gives the current title and bio", () => {
    const html = read("kinn");
    expect(html).toContain(
      "CTAO of Otaku Solutions. I teach people to build with technology: automations, agents and everything in between. I’ve been automating since IFTTT launched in 2010, and I run Claude Code LA.",
    );
    expect(html).not.toMatch(/Founder and CTO/);
  });

  it("the Summit talk names the speaker with the nickname", () => {
    const html = read("summit");
    expect(html).toContain("Speaker: Tylan “Chowderr” Miller, Otaku Solutions");
    expect(html).toContain("<h2>Tylan “Chowderr” Miller · Otaku Solutions</h2>");
    expect(html).not.toContain("Speaker: Tylan Miller");
    expect(html).not.toContain("<h2>Tylan Miller");
  });

  for (const id of ["kinn", "summit"]) {
    it(`${id}: the contact section uses the company sentence`, () => {
      const html = read(id);
      expect(html).toContain(SENTENCE);
      expect(html).not.toMatch(/builds automation and AI systems/);
    });

    it(`${id}: every link row lists the personal site first`, () => {
      const rows = bylines(read(id));
      expect(rows.length).toBeGreaterThan(0);
      for (const row of rows) expect(row[0]).toBe("https://chowderr.dev");
    });
  }
});
