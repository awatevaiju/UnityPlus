import type { NextConfig } from "next";

/**
 * Static export: the corporate site is fully pre-rendered HTML so that
 * statutory identity and contact information is present in the initial
 * document and the site can be hosted on any static host / CDN.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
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
