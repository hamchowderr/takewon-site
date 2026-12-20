import type { Config } from "@netlify/functions";

/**
 * Once a day at 09:00 UTC: calls the site's two daily jobs, the same routes a person with
 * CRON_SECRET could call. /api/demo/cleanup deletes demo videos after 7 days;
 * /api/leads/resend sends beta sign-ups the app missed again.
 */
export default async () => {
  const site = process.env.NEXT_PUBLIC_SITE_URL || process.env.URL;
  const secret = process.env.CRON_SECRET;
  if (!site || !secret) {
    console.error("daily: NEXT_PUBLIC_SITE_URL (or URL) and CRON_SECRET are needed");
    return;
  }
  for (const path of ["/api/demo/cleanup", "/api/leads/resend"]) {
    const res = await fetch(new URL(path, site), { headers: { authorization: `Bearer ${secret}` } });
    console.log(`daily: ${path} ${res.status} ${await res.text()}`);
  }
};

export const config: Config = { schedule: "0 9 * * *" };
