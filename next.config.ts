import { createMDX } from "fumadocs-mdx/next";
import type { NextConfig } from "next";

// Videos, sound and captions live in R2 (bucket takewon-media), not in public/: every deployment
// would otherwise carry 389 MB of them. Their old addresses on the site redirect there, so links,
// the dashboard's Watch how button and the pages' own <video> tags keep working.
const MEDIA_URL = (process.env.NEXT_PUBLIC_MEDIA_URL ?? "https://media.takewon.com").replace(/\/$/, "");
const MEDIA = "(.*\\.(?:mp4|webm|mov|mp3|m4a|wav|vtt))";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { qualities: [75, 90] },
  // The site pages and the docs have their own root layouts, so one 404 page answers for both.
  experimental: { globalNotFound: true },
  // No function carries the image library built for Alpine Linux (musl): pnpm installs it beside the one that runs.
  outputFileTracingExcludes: { "/**": ["./node_modules/.pnpm/@img+sharp*linuxmusl*/**"] },
  // The docs for AI apps and agents (src/lib/llms.ts): each page as Markdown, and the llms.txt files
  // The self-hosting guides moved under /docs/self-hosting when the docs split into two sections.
  async redirects() {
    // Coaches and Webinars became one page, Recorded Sessions.
    const merged = ["coaches", "webinars"].map((id) => ({ source: `/use-cases/${id}`, destination: "/use-cases/recorded-sessions", permanent: true }));
    const media = ["media", "watch"].map((dir) => ({ source: `/${dir}/:file${MEDIA}`, destination: `${MEDIA_URL}/${dir}/:file`, permanent: true }));
    return [...media, ...merged, ...["requirements", "install", "install-server", "install-with-ai", "updating", "uninstall", "help"].flatMap((page) => [
      { source: `/docs/${page}`, destination: `/docs/self-hosting/${page}`, permanent: true },
      { source: `/docs/${page}.md`, destination: `/docs/self-hosting/${page}.md`, permanent: true },
    ])];
  },
  async rewrites() {
    return [
      { source: "/llms.txt", destination: "/llms.mdx/llms.txt" },
      { source: "/llms-full.txt", destination: "/llms.mdx/llms-full.txt" },
      { source: "/docs.md", destination: "/llms.mdx/docs.md" },
      { source: "/docs/:path*.md", destination: "/llms.mdx/docs/:path*.md" },
    ];
  },
};

// Fumadocs: the docs under /docs are MDX files in content/docs (src/lib/source.ts).
const withMDX = createMDX();

export default withMDX(nextConfig);
