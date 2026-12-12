import { act, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AutomationFlow } from "./AutomationFlow";

const steps = ["Clips for a platform", "Follow the speaker", "Caption video"];
const states = () => within(screen.getByRole("list", { name: "How it runs" })).getAllByRole("listitem").map((li) => li.dataset.state);

function motion(reduce: boolean) {
  vi.stubGlobal("matchMedia", (q: string) => ({ matches: reduce && q.includes("reduce"), addEventListener: () => {}, removeEventListener: () => {} }));
}

// Chowderr 2026-12-10 10:04 PM: the ready-made shows as an automation running through the app's step icons
describe("AutomationFlow", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("runs down the trigger, each step and the Library, then starts over", () => {
    motion(false);
    vi.useFakeTimers();
    render(<AutomationFlow when="A new episode video comes in" steps={steps} />);
    expect(states()).toEqual(["running", "waiting", "waiting", "waiting", "waiting"]);
    act(() => vi.advanceTimersByTime(850 * 2));
    expect(states()).toEqual(["done", "done", "running", "waiting", "waiting"]);
    act(() => vi.advanceTimersByTime(850 * 3));
    expect(states()).toEqual(["done", "done", "done", "done", "done"]);
    act(() => vi.advanceTimersByTime(850 * 4));
    expect(states()[0]).toBe("running");
  });

  it("shows the run finished and still when less motion is asked for", () => {
    motion(true);
    vi.useFakeTimers();
    render(<AutomationFlow when="Another automation finishes a video" steps={["Make Thumbnails"]} />);
    expect(states()).toEqual(["done", "done", "done"]);
    act(() => vi.advanceTimersByTime(5000));
    expect(states()).toEqual(["done", "done", "done"]);
  });
});
