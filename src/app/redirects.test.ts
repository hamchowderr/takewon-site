// @vitest-environment node
import { describe, expect, it } from "vitest";
import config from "../../next.config";

describe("redirects", () => {
  it("sends old use case pages to where their content went", async () => {
    const redirects = await config.redirects!();
    expect(redirects).toContainEqual({ source: "/use-cases/coaches", destination: "/use-cases/recorded-sessions", permanent: true });
    expect(redirects).toContainEqual({ source: "/use-cases/webinars", destination: "/use-cases/recorded-sessions", permanent: true });
    // Editing With AI was dropped as a use case (outline approved 2026-12-10); its points are on AI Apps.
    expect(redirects).toContainEqual({ source: "/use-cases/local-ai", destination: "/ai-apps", permanent: true });
  });
});
