import { NextResponse } from "next/server";
import { r2Store } from "@/lib/demo/store";
import { storageReady } from "@/lib/r2";

/** Daily (netlify/functions/daily.mts): deletes visitors' uploaded videos after 7 days. */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) return NextResponse.json({ ok: false }, { status: 401 });
  if (!storageReady()) return NextResponse.json({ ok: true, removed: 0 });
  const removed = await r2Store.removeUploadsBefore(Date.now() - 7 * 24 * 60 * 60_000);
  return NextResponse.json({ ok: true, removed });
}
