import { beforeEach, describe, expect, it, vi } from "vitest";

const r2 = vi.hoisted(() => ({ uploadLink: vi.fn(async (key: string) => `https://r2.example/${key}?signed=1`) }));
vi.mock("@/lib/r2", () => r2);

import { memoryStore, keyFor } from "@/lib/demo/store";
import { newDemo } from "@/lib/demo/run";
import type { DemoDeps } from "@/lib/demo/service";

const deps = vi.hoisted(() => ({ current: null as unknown }));
vi.mock("@/lib/demo/deps", () => ({ demoDeps: () => deps.current }));

import { POST } from "./route";

const secret = "s".repeat(64);
const ask = (body: unknown) => POST(new Request("http://localhost/api/demo/upload", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }));

describe("POST /api/demo/upload", () => {
  let store: ReturnType<typeof memoryStore>;
  beforeEach(async () => {
    r2.uploadLink.mockClear();
    store = memoryStore();
    deps.current = { store, secret } as unknown as DemoDeps;
    await store.save(newDemo("d1", { name: "Ava", email: "ava@studio.co" }, { name: "talk.MP4", size: 5_000_000 }, Date.now()), null);
  });

  it("signs a link for the booked file, its size and a video type, for an hour", async () => {
    const res = await ask({ id: "d1", key: keyFor("d1", secret), type: "video/mp4" });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ url: "https://r2.example/demos/d1/source.mp4?signed=1", contentType: "video/mp4" });
    expect(r2.uploadLink).toHaveBeenCalledWith("demos/d1/source.mp4", { type: "video/mp4", size: 5_000_000 }, 3600);
  });

  it("falls back to a plain binary type for anything that isn't a video type", async () => {
    await ask({ id: "d1", key: keyFor("d1", secret), type: "text/html" });
    expect(r2.uploadLink).toHaveBeenCalledWith("demos/d1/source.mp4", { type: "application/octet-stream", size: 5_000_000 }, 3600);
  });

  it("refuses a wrong key, an unknown run, or a run that is past uploading", async () => {
    expect((await ask({ id: "d1", key: "wrong" })).status).toBe(400);
    expect((await ask({ id: "nope", key: keyFor("nope", secret) })).status).toBe(400);
    const found = await store.load("d1");
    await store.save({ ...found!.demo, stage: "running" } as never, found!.version);
    expect((await ask({ id: "d1", key: keyFor("d1", secret) })).status).toBe(400);
    expect(r2.uploadLink).not.toHaveBeenCalled();
  });

  it("says uploads are off while storage isn't set up", async () => {
    deps.current = null;
    expect((await ask({ id: "d1", key: keyFor("d1", secret) })).status).toBe(503);
  });
});
