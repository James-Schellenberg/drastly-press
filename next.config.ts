import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

/**
 * `next dev` → `.next-dev` (avoids _buildManifest / chunk races with build output).
 * `next build` / `next start` / export → `.next`
 */
export default function nextConfig(phase: string): NextConfig {
  return {
    outputFileTracingRoot: projectRoot,
    distDir:
      phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
    async redirects() {
      return [
        { source: "/book", destination: "/shop/drastly-paperback", permanent: false },
        { source: "/library/drastly-paperback", destination: "/shop/drastly-paperback", permanent: false },
        { source: "/library", destination: "/shop", permanent: false },
        { source: "/library/:slug", destination: "/shop", permanent: false },
        { source: "/collection", destination: "/shop", permanent: false },
        { source: "/collection/:path*", destination: "/shop", permanent: false },
        { source: "/word", destination: "/", permanent: false },
        { source: "/desk", destination: "/", permanent: false },
        { source: "/press", destination: "/", permanent: false },
        { source: "/contact", destination: "/", permanent: false },
        { source: "/retail-inquiries", destination: "/", permanent: false },
        { source: "/retail-procurement", destination: "/", permanent: false },
        { source: "/distributor-application", destination: "/", permanent: false },
        { source: "/vendor-dashboard", destination: "/", permanent: false },
        { source: "/vendor-dashboard/:path*", destination: "/", permanent: false },
        { source: "/account", destination: "/", permanent: false },
        { source: "/account/:path*", destination: "/", permanent: false },
      ];
    },
  };
}
