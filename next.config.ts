import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function nextConfig(phase: string): NextConfig {
  return {
    // Keep production builds from overwriting files used by the running dev server.
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",

    // Enables React strict mode for highlighting potential problems in development.
    reactStrictMode: true,

    // Images are served from /public, so no remote image domains are required.
    images: {
      remotePatterns: [],
    },
  };
}
