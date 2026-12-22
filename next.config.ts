import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // If `next dev` stops picking up globals.css edits, restart it: edits to this file do.
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  images: {
    qualities: [75],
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
