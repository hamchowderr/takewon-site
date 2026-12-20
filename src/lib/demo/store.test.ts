import { beforeEach, describe, expect, it, vi } from "vitest";

const r2 = vi.hoisted(() => ({
  getObject: vi.fn(),
  putJson: vi.fn(),
  headObject: vi.fn(),
  listObjects: vi.fn(),
  deleteObject: vi.fn(),
  readLink: vi.fn(async (key: string) => `https://r2.example/${key}?signed=1`),
}));
vi.mock("@/lib/r2", () => r2);

import { r2Store } from "./store";

describe("the run file in R2", () => {
  beforeEach(() => Object.values(r2).forEach((f) => f.mockClear()));

  it("saves against the version it read, so two saves at once can't both land", async () => {
    r2.getObject.mockResolvedValueOnce({ text: JSON.stringify({ id: "d1" }), etag: '"abc123"', uploadedAt: new Date() });
    r2.putJson.mockResolvedValueOnce(true);
    const found = await r2Store.load("d1");
    expect(found?.version).toBe('"abc123"');
    expect(await r2Store.save({ id: "d1" } as never, found!.version)).toBe(true);
    expect(r2.putJson).toHaveBeenCalledWith("demos/d1/run.json", { id: "d1" }, { ifMatch: '"abc123"' });
  });

  it("writes a new run only when none is there, and answers false when R2 refuses", async () => {
    r2.putJson.mockResolvedValueOnce(false);
    expect(await r2Store.save({ id: "d2" } as never, null)).toBe(false);
    expect(r2.putJson).toHaveBeenCalledWith("demos/d2/run.json", { id: "d2" }, { ifAbsent: true });
  });

  it("gives each email one run", async () => {
    r2.putJson.mockResolvedValueOnce(true).mockResolvedValueOnce(false);
    expect(await r2Store.claimEmail("Ava@Studio.co ", "d1")).toBe(true);
    expect(await r2Store.claimEmail("ava@studio.co", "d2")).toBe(false);
    const [first, second] = r2.putJson.mock.calls;
    expect(first[0]).toMatch(/^demos\/emails\/[0-9a-f]{64}\.json$/);
    expect(second[0]).toBe(first[0]);
    expect(first[2]).toEqual({ ifAbsent: true });
  });

  it("stops counting runs when today is full", async () => {
    r2.getObject.mockResolvedValueOnce({ text: JSON.stringify({ count: 40 }), etag: '"d"', uploadedAt: new Date() });
    expect(await r2Store.countToday(40, new Date("2026-12-20T10:00:00Z"))).toBe(false);
    expect(r2.putJson).not.toHaveBeenCalled();
  });

  it("gives the toolkit a link to the upload for a day", async () => {
    expect(await r2Store.readLink("demos/d1/source.mp4", Date.now())).toBe("https://r2.example/demos/d1/source.mp4?signed=1");
    expect(r2.readLink).toHaveBeenCalledWith("demos/d1/source.mp4", 86400);
  });

  it("removes only uploaded videos older than the cut-off", async () => {
    const old = new Date("2026-12-01T00:00:00Z"), fresh = new Date("2026-12-19T00:00:00Z");
    r2.listObjects.mockResolvedValueOnce([
      { key: "demos/a/source.mp4", uploadedAt: old, etag: "" },
      { key: "demos/a/run.json", uploadedAt: old, etag: "" },
      { key: "demos/b/source.mov", uploadedAt: fresh, etag: "" },
    ]);
    expect(await r2Store.removeUploadsBefore(new Date("2026-12-10T00:00:00Z").getTime())).toBe(1);
    expect(r2.deleteObject).toHaveBeenCalledTimes(1);
    expect(r2.deleteObject).toHaveBeenCalledWith("demos/a/source.mp4");
  });
});
