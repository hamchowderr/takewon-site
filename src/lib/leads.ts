import { getObject, listObjects, putJson, storageReady } from "@/lib/r2";
import { checkEarlyAccess, type EarlyAccessInput } from "@/lib/early-access";

/**
 * Keeps every sign-up as its own private file in the site's R2 bucket (lib/r2)
 * (leads/YYYY-MM-DD/<kind>-<id>.json), so none is lost when email is not set up yet or a
 * send fails, and they can be followed up in bulk later. Without R2 set up, nothing is
 * kept and this answers false.
 *
 * A beta sign-up's file also says whether the app took it (`inApp`). One the app missed
 * (`inApp: false`) is sent again by /api/leads/resend until it gets through.
 */
export type LeadKind = "early-access" | "preview";

const write = async (pathname: string, data: Record<string, unknown>) => {
  await putJson(pathname, data);
};

export async function saveLead(kind: LeadKind, data: Record<string, unknown>, now = new Date()): Promise<boolean> {
  if (!storageReady()) return false;
  const day = now.toISOString().slice(0, 10);
  const id = crypto.randomUUID();
  try {
    await write(`leads/${day}/${kind}-${id}.json`, { kind, at: now.toISOString(), ...data });
    return true;
  } catch (error) {
    console.error("leads: could not keep the sign-up", error instanceof Error ? error.message : error);
    return false;
  }
}

export type LeadFiles = {
  /** Paths of every beta sign-up file. */
  paths(): Promise<string[]>;
  read(pathname: string): Promise<Record<string, unknown> | null>;
  write(pathname: string, data: Record<string, unknown>): Promise<void>;
};

export const r2Leads: LeadFiles = {
  async paths() {
    return (await listObjects("leads/")).map((o) => o.key).filter((p) => p.split("/").pop()!.startsWith("early-access-"));
  },
  async read(pathname) {
    const file = await getObject(pathname);
    return file ? JSON.parse(file.text) : null;
  },
  async write(pathname, data) {
    await write(pathname, data);
  },
};

/**
 * Sends every beta sign-up the app missed to the app again, and marks each one that gets
 * through. Files without `inApp` (kept before the site recorded it) are left alone.
 * Returns how many were sent and how many are still waiting.
 */
export async function resendMissed(
  files: LeadFiles,
  send: (v: EarlyAccessInput) => Promise<boolean>,
  now = new Date(),
): Promise<{ sent: number; waiting: number }> {
  let sent = 0, waiting = 0;
  for (const pathname of await files.paths()) {
    const data = await files.read(pathname);
    if (!data || data.inApp !== false) continue;
    const checked = checkEarlyAccess(data);
    if (!checked.ok) continue;
    if (await send(checked.value)) {
      await files.write(pathname, { ...data, inApp: true, sentAt: now.toISOString() });
      sent++;
    } else {
      waiting++;
    }
  }
  return { sent, waiting };
}
