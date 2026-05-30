import type { NextConfig } from "next";

// Static export config for Cloudflare Pages.
// Verified against Next 16.2.6 bundled docs: node_modules/next/dist/docs/01-app/02-guides/static-exports.md
// - output: "export"  -> `next build` emits a static `out/` directory (what Cloudflare Pages serves)
// - images.unoptimized -> the default next/image optimizer needs a server; static export requires a
//   custom loader OR unoptimized images. We use unoptimized so the build needs no image service.
// - trailingSlash -> emit `/route/index.html` so deep links resolve cleanly on static hosts.
const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  // Pin the workspace root to this project. Without this, Next infers the root from the
  // nearest lockfile and picked up a stray ~/package-lock.json in the home dir, emitting a
  // "multiple lockfiles" warning. Pinning keeps the build deterministic on Cloudflare too.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
