"use client";

import { Download } from "lucide-react";
import { useSyncExternalStore } from "react";
import type { Download as File, Os } from "@/lib/releases";

const NAMES: Record<Os, string> = { mac: "Mac", windows: "Windows", linux: "Linux" };

/** Which computer the visitor is on, from what the browser says about itself. */
export function osFrom(platform: string, userAgent: string): Os | null {
  const s = `${platform} ${userAgent}`.toLowerCase();
  if (/iphone|ipad|android/.test(s)) return null;
  if (/mac/.test(s)) return "mac";
  if (/win/.test(s)) return "windows";
  if (/linux|x11|cros/.test(s)) return "linux";
  return null;
}

const noChange = () => () => {};
function visitorOs() {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  return osFrom(nav.userAgentData?.platform ?? navigator.platform ?? "", navigator.userAgent);
}

/** The hero's main button: the installer for the visitor's computer, or the list of every download. */
export function DownloadForYou({ files }: { files: File[] | null }) {
  const os = useSyncExternalStore(noChange, visitorOs, () => null);
  const file = os && files?.find((f) => f.os === os);
  return file ? (
    <a className="btn primary" href={file.href} data-os={os}>
      <Download size={18} aria-hidden="true" />
      Download for {NAMES[os]}
    </a>
  ) : (
    <a className="btn primary" href="#download">
      <Download size={18} aria-hidden="true" />
      Download the desktop app
    </a>
  );
}
