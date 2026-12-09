import { describe, expect, it } from "vitest";
import { osFrom } from "./DownloadForYou";
import { releaseFiles } from "@/lib/releases";

describe("the install page's download button", () => {
  it("knows a Mac, a Windows PC and a Linux computer, and offers nothing for a phone", () => {
    expect(osFrom("macOS", "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)")).toBe("mac");
    expect(osFrom("Win32", "Mozilla/5.0 (Windows NT 10.0; Win64; x64)")).toBe("windows");
    expect(osFrom("Linux x86_64", "Mozilla/5.0 (X11; Linux x86_64)")).toBe("linux");
    expect(osFrom("iPhone", "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)")).toBeNull();
    expect(osFrom("Linux armv8l", "Mozilla/5.0 (Linux; Android 15)")).toBeNull();
  });

  it("names each installer the way the desktop build names it, with a Mac file first for Apple silicon", () => {
    const files = releaseFiles("1.2.3");
    expect(files.find((f) => f.os === "mac")!.file).toBe("Takewon_1.2.3_aarch64.dmg");
    expect(files.filter((f) => f.os === "windows").map((f) => f.file)).toEqual(["Takewon_1.2.3_x64-setup.exe", "Takewon_1.2.3_x64_en-US.msi"]);
    expect(files.every((f) => f.href.startsWith("https://github.com/hamchowderr/takewon/releases/download/desktop-v1.2.3/"))).toBe(true);
  });
});

describe("the install prompts on screen", () => {
  it("join a sentence's broken lines but keep the paragraphs, the rules and the command on their own lines", async () => {
    const { reflow } = await import("./InstallWays");
    const { PROMPT_COMPUTER } = await import("@/lib/install");
    const shown = reflow(PROMPT_COMPUTER);
    expect(shown).toContain('Follow "Path 1: Your Own Computer" in docs/install-with-ai.md of the GitHub repository hamchowderr/takewon, in order, and check each step before the next.');
    expect(shown).toContain("\n\nRules:\n- Never print, echo, log or repeat a secret: keys, tokens, passwords, the admin key. Check that a secret is set by its name and length only.\n- When");
    expect(shown).toContain("\n  gh api repos/hamchowderr/takewon");
  });
});
