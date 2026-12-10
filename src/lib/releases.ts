import { CODE_URL } from "@/lib/contact";

/** Where every desktop release is listed. */
export const RELEASES_URL = `${CODE_URL}/releases/latest`;

/** The file the desktop app's own updater reads: it names the newest version. */
const LATEST_JSON = `${CODE_URL}/releases/latest/download/latest.json`;

export type Os = "mac" | "windows" | "linux";
export type Download = { os: Os; label: string; file: string; href: string };
export type Release = { version: string; date: string; files: Download[] };

/** The installers each desktop release ships, named the way its build names them. */
export function releaseFiles(version: string): Download[] {
  const at = (file: string) => `${CODE_URL}/releases/download/desktop-v${version}/${file}`;
  const files: [Os, string, string][] = [
    ["mac", "Apple silicon", `Takewon_${version}_aarch64.dmg`],
    ["mac", "Intel", `Takewon_${version}_x64.dmg`],
    ["windows", "Installer (.exe)", `Takewon_${version}_x64-setup.exe`],
    ["windows", "Windows Installer (.msi)", `Takewon_${version}_x64_en-US.msi`],
    ["linux", "AppImage", `Takewon_${version}_amd64.AppImage`],
    ["linux", "Debian, Ubuntu (.deb)", `Takewon_${version}_amd64.deb`],
    ["linux", "Fedora, RHEL (.rpm)", `Takewon-${version}-1.x86_64.rpm`],
  ];
  return files.map(([os, label, file]) => ({ os, label, file, href: at(file) }));
}

/** The newest desktop release, checked once an hour. Without it the page links to the releases list. */
export async function latestRelease(): Promise<Release | null> {
  try {
    const res = await fetch(LATEST_JSON, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    const json = (await res.json()) as { version?: string; pub_date?: string };
    if (!json.version || !/^\d+\.\d+\.\d+$/.test(json.version)) return null;
    return { version: json.version, date: json.pub_date ?? "", files: releaseFiles(json.version) };
  } catch {
    return null;
  }
}
