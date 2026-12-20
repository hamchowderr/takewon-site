// @vitest-environment node
import { readdirSync, statSync } from "node:fs";
import { extname, join } from "node:path";
import { describe, expect, it } from "vitest";
import nextConfig from "../next.config";
import { TYPES } from "../scripts/upload-media.mjs";

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]));

// Everything in public/ is copied into every deployment, and the host bills storage per deployment
// kept. Videos, sound and captions go in media-source/ and are served from R2 (pnpm media:upload).
describe("media files", () => {
  it("are not in public/", () => {
    const media = walk("public").filter((f) => extname(f).toLowerCase() in TYPES);
    expect(media, "move these to media-source/ and run pnpm media:upload").toEqual([]);
  });

  it("redirect from their old addresses to media.takewon.com", async () => {
    const redirects = await nextConfig.redirects!();
    for (const dir of ["media", "watch"]) {
      const rule = redirects.find((r) => r.source.startsWith(`/${dir}/`));
      expect(rule?.destination, dir).toBe(`https://media.takewon.com/${dir}/:file`);
      const pattern = new RegExp(`^${rule!.source.replace(":file", "")}$`);
      expect(pattern.test(`/${dir}/features/runs.mp4`), dir).toBe(true);
      expect(pattern.test(`/${dir}/features/runs.jpg`), dir).toBe(false);
    }
  });
});
