import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getObject, listObjects, putJson, readLink, storageReady, uploadLink } from "./r2";

const fetchMock = vi.fn();

function setUp() {
  vi.stubEnv("R2_ACCOUNT_ID", "0123456789abcdef0123456789abcdef");
  vi.stubEnv("R2_BUCKET", "takewon-site");
  vi.stubEnv("R2_ACCESS_KEY_ID", "test-access-key");
  vi.stubEnv("R2_SECRET_ACCESS_KEY", "test-secret-key");
}

/** The request aws4fetch sent: a Request it built from the URL and init. */
const sent = (i = 0) => fetchMock.mock.calls[i][0] as Request;

describe("R2 storage", () => {
  beforeEach(() => vi.stubGlobal("fetch", fetchMock));
  afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); fetchMock.mockReset(); });

  it("is off until all four settings are there", () => {
    expect(storageReady()).toBe(false);
    setUp();
    expect(storageReady()).toBe(true);
    vi.stubEnv("R2_SECRET_ACCESS_KEY", "");
    expect(storageReady()).toBe(false);
  });

  it("reads a file uncompressed with its ETag, and answers null when it isn't there", async () => {
    setUp();
    fetchMock.mockResolvedValueOnce(new Response('{"a":1}', { status: 200, headers: { etag: '"e1"', "last-modified": "Sat, 19 Dec 2026 10:00:00 GMT" } }));
    expect(await getObject("demos/d1/run.json")).toEqual({ text: '{"a":1}', etag: '"e1"', uploadedAt: new Date("2026-12-19T10:00:00Z") });
    expect(sent().url).toBe("https://0123456789abcdef0123456789abcdef.r2.cloudflarestorage.com/takewon-site/demos/d1/run.json");
    expect(sent().headers.get("accept-encoding")).toBe("identity");
    expect(sent().headers.get("authorization")).toMatch(/^AWS4-HMAC-SHA256 Credential=test-access-key\//);
    fetchMock.mockResolvedValueOnce(new Response("", { status: 404 }));
    expect(await getObject("missing.json")).toBeNull();
  });

  it("writes only over the version it was given, and answers false when that changed", async () => {
    setUp();
    fetchMock.mockResolvedValueOnce(new Response("", { status: 412 }));
    expect(await putJson("demos/d1/run.json", { a: 1 }, { ifMatch: '"e1"' })).toBe(false);
    expect(sent().method).toBe("PUT");
    expect(sent().headers.get("if-match")).toBe('"e1"');
    fetchMock.mockResolvedValueOnce(new Response("", { status: 200 }));
    expect(await putJson("demos/emails/h.json", { id: "d1" }, { ifAbsent: true })).toBe(true);
    expect(sent(1).headers.get("if-none-match")).toBe("*");
    expect(JSON.parse(await sent(1).text())).toEqual({ id: "d1" });
  });

  it("fails loudly on any other refusal", async () => {
    setUp();
    fetchMock.mockResolvedValueOnce(new Response("", { status: 403 }));
    await expect(putJson("x.json", {})).rejects.toThrow("R2 put x.json: 403");
  });

  it("lists every page of a prefix", async () => {
    setUp();
    fetchMock
      .mockResolvedValueOnce(new Response(`<ListBucketResult><IsTruncated>true</IsTruncated><NextContinuationToken>t&amp;2</NextContinuationToken><Contents><Key>leads/a &amp; b.json</Key><LastModified>2026-11-19T20:35:42.000Z</LastModified><ETag>"x"</ETag></Contents></ListBucketResult>`))
      .mockResolvedValueOnce(new Response(`<ListBucketResult><IsTruncated>false</IsTruncated><Contents><Key>leads/c.json</Key><LastModified>2026-12-09T06:42:31.000Z</LastModified><ETag>"y"</ETag></Contents></ListBucketResult>`));
    const all = await listObjects("leads/");
    expect(all.map((o) => o.key)).toEqual(["leads/a & b.json", "leads/c.json"]);
    expect(all[0].uploadedAt).toEqual(new Date("2026-11-19T20:35:42.000Z"));
    expect(new URL(sent(0).url).searchParams.get("prefix")).toBe("leads/");
    expect(new URL(sent(1).url).searchParams.get("continuation-token")).toBe("t&2");
  });

  it("signs a download link that expires", async () => {
    setUp();
    const url = new URL(await readLink("demos/d1/source.mp4", 86400));
    expect(url.pathname).toBe("/takewon-site/demos/d1/source.mp4");
    expect(url.searchParams.get("X-Amz-Expires")).toBe("86400");
    expect(url.searchParams.get("X-Amz-Signature")).toMatch(/^[0-9a-f]{64}$/);
  });

  it("signs an upload link that holds the file to its booked size and type", async () => {
    setUp();
    const url = new URL(await uploadLink("demos/d1/source.mp4", { type: "video/mp4", size: 5_000_000 }, 3600));
    expect(url.searchParams.get("X-Amz-Expires")).toBe("3600");
    expect(url.searchParams.get("X-Amz-SignedHeaders")?.split(";")).toEqual(expect.arrayContaining(["content-length", "content-type", "host"]));
  });
});
