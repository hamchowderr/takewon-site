import { AwsClient } from "aws4fetch";

/**
 * The site's private Cloudflare R2 bucket, reached over R2's S3 API: sign-ups (lib/leads),
 * demo runs and uploads (lib/demo/store), and the once-a-day email marks (lib/guard).
 * Needs R2_ACCOUNT_ID, R2_BUCKET, R2_ACCESS_KEY_ID and R2_SECRET_ACCESS_KEY; without them
 * nothing is kept and storageReady() answers false.
 */
type Setup = { client: AwsClient; base: string };

function setup(): Setup | null {
  const account = process.env.R2_ACCOUNT_ID, bucket = process.env.R2_BUCKET;
  const accessKeyId = process.env.R2_ACCESS_KEY_ID, secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
  if (!account || !bucket || !accessKeyId || !secretAccessKey) return null;
  return {
    client: new AwsClient({ accessKeyId, secretAccessKey, service: "s3", region: "auto" }),
    base: `https://${account}.r2.cloudflarestorage.com/${bucket}`,
  };
}

export const storageReady = () => setup() !== null;

function need(): Setup {
  const s = setup();
  if (!s) throw new Error("R2 storage is not set up");
  return s;
}

const objectUrl = (base: string, key: string) => `${base}/${key.split("/").map(encodeURIComponent).join("/")}`;

export type StoredObject = { key: string; uploadedAt: Date; etag: string };

/** Reads a file. Null when it isn't there. */
export async function getObject(key: string): Promise<{ text: string; etag: string; uploadedAt: Date } | null> {
  const { client, base } = need();
  const res = await client.fetch(objectUrl(base, key), { headers: { "accept-encoding": "identity" } });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`R2 get ${key}: ${res.status}`);
  return { text: await res.text(), etag: res.headers.get("etag") ?? "", uploadedAt: new Date(res.headers.get("last-modified") ?? 0) };
}

/** Whether a file is there, and when it was written. */
export async function headObject(key: string): Promise<{ uploadedAt: Date } | null> {
  const { client, base } = need();
  const res = await client.fetch(objectUrl(base, key), { method: "HEAD" });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`R2 head ${key}: ${res.status}`);
  return { uploadedAt: new Date(res.headers.get("last-modified") ?? 0) };
}

/**
 * Writes a JSON file. `ifMatch` writes only over that version; `ifAbsent` only when no file
 * is there yet. Answers false when that condition fails (412), so callers can read again.
 */
export async function putJson(key: string, value: unknown, when: { ifMatch?: string; ifAbsent?: boolean } = {}): Promise<boolean> {
  const { client, base } = need();
  const headers: Record<string, string> = { "content-type": "application/json" };
  if (when.ifMatch) headers["if-match"] = when.ifMatch;
  if (when.ifAbsent) headers["if-none-match"] = "*";
  const res = await client.fetch(objectUrl(base, key), { method: "PUT", headers, body: JSON.stringify(value, null, 2) });
  if (res.status === 412) return false;
  if (!res.ok) throw new Error(`R2 put ${key}: ${res.status}`);
  return true;
}

const tag = (xml: string, name: string) => [...xml.matchAll(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`, "g"))].map((m) => m[1]);
const unescapeXml = (s: string) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");

/** Every file under a prefix, a thousand at a time. */
export async function listObjects(prefix: string): Promise<StoredObject[]> {
  const { client, base } = need();
  const out: StoredObject[] = [];
  let token: string | undefined;
  do {
    const url = new URL(base);
    url.searchParams.set("list-type", "2");
    url.searchParams.set("prefix", prefix);
    url.searchParams.set("max-keys", "1000");
    if (token) url.searchParams.set("continuation-token", token);
    const res = await client.fetch(url.toString());
    if (!res.ok) throw new Error(`R2 list ${prefix}: ${res.status}`);
    const xml = await res.text();
    for (const item of tag(xml, "Contents")) {
      out.push({ key: unescapeXml(tag(item, "Key")[0] ?? ""), uploadedAt: new Date(tag(item, "LastModified")[0] ?? 0), etag: unescapeXml(tag(item, "ETag")[0] ?? "") });
    }
    token = tag(xml, "IsTruncated")[0] === "true" ? unescapeXml(tag(xml, "NextContinuationToken")[0] ?? "") || undefined : undefined;
  } while (token);
  return out;
}

export async function deleteObject(key: string): Promise<void> {
  const { client, base } = need();
  const res = await client.fetch(objectUrl(base, key), { method: "DELETE" });
  if (!res.ok && res.status !== 404) throw new Error(`R2 delete ${key}: ${res.status}`);
}

/** A link anyone holding it can download the file from, until it expires. */
export async function readLink(key: string, seconds: number): Promise<string> {
  const { client, base } = need();
  const url = new URL(objectUrl(base, key));
  url.searchParams.set("X-Amz-Expires", String(seconds));
  return (await client.sign(url.toString(), { method: "GET", aws: { signQuery: true } })).url;
}

/**
 * A link the browser can PUT one file to, for this key only. The type and exact size are
 * part of the signature, so a different or bigger file is refused by R2 itself.
 */
export async function uploadLink(key: string, file: { type: string; size: number }, seconds: number): Promise<string> {
  const { client, base } = need();
  const url = new URL(objectUrl(base, key));
  url.searchParams.set("X-Amz-Expires", String(seconds));
  const signed = await client.sign(url.toString(), {
    method: "PUT",
    headers: { "content-type": file.type, "content-length": String(file.size) },
    aws: { signQuery: true, allHeaders: true },
  });
  return signed.url;
}
