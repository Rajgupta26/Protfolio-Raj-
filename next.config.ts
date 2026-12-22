import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // If `next dev` stops picking up globals.css edits, restart it: edits to this file do.
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  images: {
    // 90 is used for the hero portrait only; everything else stays at the default 75.
    qualities: [75, 90],
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
