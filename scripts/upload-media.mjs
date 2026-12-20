// Uploads media-source/ (the site's videos, sound and captions) to the R2 bucket served at
// media.takewon.com, at the same paths: media-source/media/x.mp4 becomes /media/x.mp4 there.
// Needs R2_ACCOUNT_ID, R2_ACCESS_KEY_ID and R2_SECRET_ACCESS_KEY for a key that may write to
// the bucket (R2_MEDIA_BUCKET, default takewon-media). Only files that differ in size are sent.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative, resolve } from "node:path";
import { AwsClient } from "aws4fetch";

export const TYPES = {
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".mov": "video/quicktime",
  ".mp3": "audio/mpeg",
  ".m4a": "audio/mp4",
  ".wav": "audio/wav",
  ".vtt": "text/vtt",
};

const ROOT = "media-source";

const walk = (dir) => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]));

async function main() {
  const { R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_MEDIA_BUCKET = "takewon-media" } = process.env;
  if (!R2_ACCOUNT_ID || !R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY) throw new Error("Set R2_ACCOUNT_ID, R2_ACCESS_KEY_ID and R2_SECRET_ACCESS_KEY.");
  const r2 = new AwsClient({ accessKeyId: R2_ACCESS_KEY_ID, secretAccessKey: R2_SECRET_ACCESS_KEY, service: "s3", region: "auto" });
  const base = `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com/${R2_MEDIA_BUCKET}`;
  let sent = 0;
  let same = 0;
  for (const file of walk(ROOT)) {
    const type = TYPES[extname(file).toLowerCase()];
    if (!type) continue;
    const key = relative(ROOT, file).split("\\").join("/");
    const size = statSync(file).size;
    const head = await r2.fetch(`${base}/${encodeURI(key)}`, { method: "HEAD" });
    if (head.ok && Number(head.headers.get("content-length")) === size) {
      same++;
      continue;
    }
    const res = await r2.fetch(`${base}/${encodeURI(key)}`, {
      method: "PUT",
      body: readFileSync(file),
      headers: { "content-type": type, "cache-control": "public, max-age=31536000, immutable" },
    });
    if (!res.ok) throw new Error(`${key}: ${res.status}`);
    sent++;
    console.log(`sent ${key}`);
  }
  console.log(`${sent} sent, ${same} already there`);
}

if (process.argv[1] && resolve(process.argv[1]) === import.meta.filename) await main();
