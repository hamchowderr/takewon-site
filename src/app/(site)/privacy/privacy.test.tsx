import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import PrivacyPage from "./page";

describe("the Google part of the privacy policy", () => {
  it("has its own Google section", () => {
    render(<PrivacyPage />);
    expect(screen.getByRole("heading", { level: 2, name: "Google" })).toBeInTheDocument();
  });

  it("states the Limited Use promise and links Google's policy", () => {
    const { container } = render(<PrivacyPage />);
    expect(container).toHaveTextContent(
      "takewon's use and transfer to any other app of information received from Google APIs will adhere to the Google API Services User Data Policy, including the Limited Use requirements.",
    );
    expect(screen.getByRole("link", { name: "Google API Services User Data Policy" })).toHaveAttribute(
      "href",
      "https://developers.google.com/terms/api-services-user-data-policy",
    );
  });

  it("says Google data is not sold, used for ads or used to train AI", () => {
    const { container } = render(<PrivacyPage />);
    expect(container).toHaveTextContent("We do not sell Google user data, use it for advertising, or use it to train AI models.");
  });

  it("comes before the list of services that help run takewon", () => {
    render(<PrivacyPage />);
    const headings = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
    expect(headings.indexOf("Google")).toBeGreaterThan(headings.indexOf("Zoom"));
    expect(headings.indexOf("Google")).toBeLessThan(headings.indexOf("Who helps us run takewon"));
  });
});

describe("what the newer features keep", () => {
  it("lists page recordings with their saved sign-ins, and licence purchases", () => {
    render(<PrivacyPage />);
    const rows = screen.getAllByRole("row").map((r) => r.querySelector("td")?.textContent);
    expect(rows).toContain("Page recordings");
    expect(rows).toContain("Licence purchases");
  });

  it("lists the services that process information as a table: what each does and receives", () => {
    render(<PrivacyPage />);
    const table = screen.getByRole("heading", { level: 2, name: "Who helps us run takewon" }).nextElementSibling!.nextElementSibling!;
    expect(table.tagName).toBe("TABLE");
    const headers = [...table.querySelectorAll("th")].map((h) => h.textContent);
    expect(headers).toEqual(["Service", "What it does", "What it receives"]);
    const names = [...table.querySelectorAll("tbody tr")].map((r) => r.querySelector("td")?.textContent);
    expect(names).toEqual(["Vercel", "Hostinger", "Cloudflare", "Anthropic", "Firecrawl", "Stripe", "toSend", "FluentCRM", "PostHog"]);
  });

  it("names no company that runs a service for us beyond the service itself", () => {
    const { container } = render(<PrivacyPage />);
    expect(container).not.toHaveTextContent("run by Otaku Solutions");
    expect(container).not.toHaveTextContent("browser profile");
  });

  it("says people can delete their own account in Settings", () => {
    const { container } = render(<PrivacyPage />);
    expect(container).toHaveTextContent("You can delete your account yourself in Account settings");
    expect(container).not.toHaveTextContent(/to delete your account and everything in it, email/);
  });
});
