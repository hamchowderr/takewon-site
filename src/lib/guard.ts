import { headObject, putJson, storageReady } from "@/lib/r2";

/**
 * Keeps the early-access form for people. Three layers, each cheap:
 *
 * 1. Cloudflare Turnstile: an invisible check the browser passes before it sends (see
 *    components/turnstile.ts), read here from the x-turnstile-token header. Skipped
 *    while TURNSTILE_SECRET_KEY is not set.
 * 2. A per-address allowance: forty sign-ups in ten minutes from one address (a room on
 *    one Wi-Fi at a talk), and a
 *    ceiling for everyone together, so a script can't flood the list or the inbox.
 * 3. One set of emails per address a day: the same email typed again is still kept, but
 *    nobody is emailed twice, so the form can't be used to fill a stranger's inbox.
 */

const WINDOW = 10 * 60 * 1000;
// A room at a talk shares one Wi-Fi address, so this allows a crowd; Turnstile keeps scripts out.
const PER_ADDRESS = 40;
const EVERYONE = 100;
const DEMO_PER_ADDRESS = 3;
const MAIL_GAP = 24 * 60 * 60 * 1000;

const SITEVERIFY = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

/**
 * True when Turnstile says the request came from a bot, or brought no token at all. Fails
 * open when Cloudflare can't be reached, so a hiccup never loses a lead.
 */
export async function looksLikeBot(request: Request): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return false;
  const token = request.headers.get("x-turnstile-token");
  if (!token) return true;
  try {
    const res = await fetch(SITEVERIFY, {
      method: "POST",
      body: new URLSearchParams({ secret, response: token, remoteip: addressOf(request) }),
    });
    const answer = (await res.json()) as { success?: boolean };
    return answer.success !== true;
  } catch (error) {
    console.error("guard: Turnstile could not check", error instanceof Error ? error.message : error);
    return false;
  }
}

/** The visitor's address, as the host saw it. */
export function addressOf(request: Request): string {
  const real = request.headers.get("x-nf-client-connection-ip")?.trim() || request.headers.get("x-real-ip")?.trim();
  if (real) return real;
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

const seen = new Map<string, number[]>();

function recent(key: string, now: number): number[] {
  const kept = (seen.get(key) ?? []).filter((at) => now - at < WINDOW);
  seen.set(key, kept);
  return kept;
}

/**
 * Takes one sign-up from the address's allowance and everyone's. Counted per server
 * instance, which the host reuses for many requests; a determined attacker on many
 * instances still meets Turnstile and the one-email-a-day rule.
 */
export function takeSignUp(address: string, now = Date.now()): boolean {
  const mine = recent(`a:${address}`, now);
  const all = recent("all", now);
  if (mine.length >= PER_ADDRESS || all.length >= EVERYONE) return false;
  mine.push(now);
  all.push(now);
  return true;
}

/**
 * Takes one real demo run from the address's allowance: three bookings in ten minutes.
 * The run itself is also held to one per email and a daily cap for everyone (lib/demo).
 */
export function takeDemoRun(address: string, now = Date.now()): boolean {
  const mine = recent(`d:${address}`, now);
  if (mine.length >= DEMO_PER_ADDRESS) return false;
  mine.push(now);
  return true;
}

/** Only for tests: forgets every sign-up and demo run counted so far. */
export function forgetSignUps(): void {
  seen.clear();
}

async function mailboxKey(email: string): Promise<string> {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(email.trim().toLowerCase()));
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * Whether this address may be emailed now, and if so, notes that it was. Kept in the
 * site's private R2 bucket as a hash of the address, never the address itself. Without
 * R2 set up every address may be emailed.
 */
export async function mayEmail(email: string, now = Date.now()): Promise<boolean> {
  if (!storageReady()) return true;
  const path = `mailed/${await mailboxKey(email)}.json`;
  try {
    const found = await headObject(path);
    if (found && now - found.uploadedAt.getTime() < MAIL_GAP) return false;
  } catch {
    // The store did not answer: carry on.
  }
  try {
    await putJson(path, { at: new Date(now).toISOString() });
  } catch (error) {
    console.error("guard: could not note the email", error instanceof Error ? error.message : error);
  }
  return true;
}
