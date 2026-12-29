import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { act, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { EarlyAccessDialog } from "@/components/EarlyAccessDialog";
import { PricingTop } from "@/components/pricing/Top";
import { Hero } from "@/components/sections/Hero";
import { BETA_FAQ } from "@/components/sections/Beta";
import { BETA_FREE, HOSTED_BETA, OWN_COPY } from "./beta-copy";

const SRC = path.resolve(__dirname, "..");

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = path.join(dir, name);
    if (statSync(p).isDirectory()) return files(p);
    return /\.tsx?$/.test(name) && !/\.test\.tsx?$/.test(name) ? [p] : [];
  });
}

describe("what visitors need to know about the beta", () => {
  it("home, pricing and the sign-up window each say the beta is free and hosted", () => {
    const hero = render(<Hero />);
    expect(hero.container).toHaveTextContent(`${BETA_FREE}. ${HOSTED_BETA}`);
    hero.unmount();

    const pricing = render(<PricingTop />);
    expect(pricing.container).toHaveTextContent(BETA_FREE);
    expect(pricing.container).toHaveTextContent(HOSTED_BETA);
    pricing.unmount();

    render(
      <>
        <a href="#early">Join the Beta</a>
        <EarlyAccessDialog />
      </>,
    );
    act(() => {
      screen.getByRole("link", { name: "Join the Beta" }).click();
    });
    expect(screen.getByRole("dialog")).toHaveTextContent(`${BETA_FREE}. ${HOSTED_BETA}`);
  });

  it("matches the beta page's wording", () => {
    const beta = readFileSync(path.join(SRC, "components/sections/Beta.tsx"), "utf8");
    expect(beta).toContain(BETA_FREE);
  });

  it("says the hosted beta has the team features and your own copy is Community without them", () => {
    expect(HOSTED_BETA).toContain("with the team features on");
    expect(OWN_COPY).toMatch(/Community edition: one person per team and no team features, unless you add a licence key/);
    const server = BETA_FAQ.find((f) => f.q === "Do I need my own server for the beta?")!;
    expect(server.a).toContain("with the team features on");
    expect(server.a).toContain(OWN_COPY);
  });

  it("never says hosted is only planned", () => {
    const hits = files(SRC).filter((f) => /hosted (option|version) is planned/i.test(readFileSync(f, "utf8")));
    expect(hits).toEqual([]);
  });

  it("names the exception wherever a whole automation is said to use no AI per video", () => {
    const claim = /no AI (tokens are spent|tokens\]? spent|used per video|spent on each video)/i;
    const exception = /picks? or writes?|AI_EXCEPTION/;
    // These describe one thing that truly uses no AI: the demo cut at the pauses, and a saved command step.
    const specific = ["components/sections/SplitScene.tsx", "components/sections/use-case-data.tsx"];
    const missing = files(SRC)
      .filter((f) => claim.test(readFileSync(f, "utf8")))
      .filter((f) => !exception.test(readFileSync(f, "utf8")))
      .map((f) => path.relative(SRC, f))
      .filter((f) => !specific.includes(f));
    expect(missing).toEqual([]);
  });
});
