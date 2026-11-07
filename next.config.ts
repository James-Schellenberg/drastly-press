import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

/**
 * `next dev` → `.next-dev` (avoids _buildManifest / chunk races with build output).
 * `next build` / `next start` / export → `.next`
 */
export default function nextConfig(phase: string): NextConfig {
  return {
    distDir:
      phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
    async redirects() {
      return [
        {
          source: "/retail-procurement",
          destination: "/retail-inquiries",
          permanent: true,
        },
      ];
    },
  };
}
