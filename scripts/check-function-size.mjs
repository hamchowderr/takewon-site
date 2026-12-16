// Fails when a page's server function would carry too much: Vercel stores every function of every
// kept deployment and bills it by the day. Run after `next build`; it reads the file lists Next.js traced.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const LIMIT_MB = 50;

export function functionSizes(root) {
  const app = join(root, ".next/server/app");
  if (!existsSync(app)) throw new Error("No .next/server/app: run `next build` first.");
  return readdirSync(app, { recursive: true })
    .filter((f) => String(f).endsWith(".nft.json"))
    .map((f) => {
      const trace = join(app, String(f));
      const files = JSON.parse(readFileSync(trace, "utf8")).files.map((p) => resolve(dirname(trace), p));
      const sized = files
        .filter((p) => existsSync(p) && statSync(p).isFile())
        .map((p) => ({ file: relative(root, p).replaceAll("\\", "/"), bytes: statSync(p).size }));
      return { route: String(f).replaceAll("\\", "/").replace(".js.nft.json", ""), mb: sized.reduce((n, s) => n + s.bytes, 0) / 1e6, files: sized };
    })
    .sort((a, b) => b.mb - a.mb);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const sizes = functionSizes(process.cwd());
  const over = sizes.filter((s) => s.mb > LIMIT_MB);
  console.log(`${sizes.length} functions, largest ${sizes[0].mb.toFixed(1)} MB (${sizes[0].route}), limit ${LIMIT_MB} MB`);
  for (const s of over) {
    const top = s.files.sort((a, b) => b.bytes - a.bytes).slice(0, 3).map((f) => f.file).join(", ");
    console.error(`${s.route}: ${s.mb.toFixed(1)} MB. Largest files: ${top}`);
  }
  if (over.length) process.exit(1);
}
