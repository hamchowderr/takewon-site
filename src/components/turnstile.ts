"use client";

/**
 * Cloudflare Turnstile in the browser: before the early-access form and the demo booking are
 * sent, a fresh token is fetched and sent as the x-turnstile-token header, which lib/guard.ts
 * checks. The widget stays out of sight unless Cloudflare needs the visitor to click once.
 * Without NEXT_PUBLIC_TURNSTILE_SITE_KEY no header is sent.
 */
type Turnstile = {
  render(el: HTMLElement, options: Record<string, unknown>): string;
  remove(id: string): void;
};

declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

const SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
let loading: Promise<Turnstile | null> | null = null;

function load(): Promise<Turnstile | null> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  loading ??= new Promise((resolve) => {
    const tag = document.createElement("script");
    tag.src = SCRIPT;
    tag.async = true;
    tag.onload = () => resolve(window.turnstile ?? null);
    tag.onerror = () => {
      loading = null;
      resolve(null);
    };
    document.head.appendChild(tag);
  });
  return loading;
}

/**
 * Where Cloudflare's "Verify you are human" box goes when it needs a click: inside `host`
 * (the form, next to its button) when given, so the visitor sees it; otherwise a corner box.
 */
export function placeBox(host?: HTMLElement | null): HTMLElement {
  const box = document.createElement("div");
  if (host) {
    box.style.cssText = "margin-top:12px";
    host.appendChild(box);
  } else {
    box.style.cssText = "position:fixed;right:16px;bottom:16px;z-index:60";
    document.body.appendChild(box);
  }
  return box;
}

function token(sitekey: string, turnstile: Turnstile, host?: HTMLElement | null): Promise<string | null> {
  return new Promise((resolve) => {
    const box = placeBox(host);
    let id = "";
    let done = false;
    const finish = (value: string | null) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      setTimeout(() => {
        if (id) turnstile.remove(id);
        box.remove();
      }, 0);
      resolve(value);
    };
    const timer = setTimeout(() => finish(null), 30_000);
    id = turnstile.render(box, {
      sitekey,
      appearance: "interaction-only",
      callback: (t: string) => finish(t),
      "error-callback": () => finish(null),
      "expired-callback": () => finish(null),
    });
  });
}

/** Headers to add to a protected request: the Turnstile token, when the site has a key. */
export async function turnstileHeaders(host?: HTMLElement | null): Promise<Record<string, string>> {
  const sitekey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  if (!sitekey) return {};
  const turnstile = await load();
  if (!turnstile) return {};
  const t = await token(sitekey, turnstile, host);
  return t ? { "x-turnstile-token": t } : {};
}
