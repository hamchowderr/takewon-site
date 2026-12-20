import { NextResponse } from "next/server";
import { demoDeps } from "@/lib/demo/deps";
import { MAX_BYTES } from "@/lib/demo/run";
import { mayUpload } from "@/lib/demo/service";
import { sourcePath } from "@/lib/demo/store";
import { uploadLink } from "@/lib/r2";

/**
 * Gives the browser a link to upload the visitor's video straight to the site's private R2
 * bucket: only to the place booked for their run, only the size they booked (up to 1 GB),
 * and only for an hour. R2 checks the size and type against the link's signature.
 */
export async function POST(request: Request) {
  const deps = demoDeps(request);
  if (!deps) return NextResponse.json({ error: "Uploads aren’t switched on yet." }, { status: 503 });
  const body = (await request.json().catch(() => null)) as { id?: unknown; key?: unknown; type?: unknown } | null;
  const id = typeof body?.id === "string" ? body.id : "";
  const found = id ? await deps.store.load(id).catch(() => null) : null;
  const path = found ? sourcePath(id, found.demo.fileName) : "";
  const demo = found ? await mayUpload(path, { id, key: body?.key }, deps) : null;
  if (!demo) return NextResponse.json({ error: "This upload is not booked." }, { status: 400 });
  if (!(demo.size > 0 && demo.size <= MAX_BYTES)) return NextResponse.json({ error: "That file is too big for the demo." }, { status: 400 });
  const type = typeof body?.type === "string" && /^video\/[\w.+-]+$/.test(body.type) ? body.type : "application/octet-stream";
  const url = await uploadLink(path, { type, size: demo.size }, 60 * 60);
  return NextResponse.json({ url, contentType: type });
}
