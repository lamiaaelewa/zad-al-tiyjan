import type { NextConfig } from "next";

// Static export for GitHub Pages: the site is served from https://<user>.github.io/zad-al-tiyjan/
const basePath = "/zad-al-tiyjan";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  // Each page becomes <path>/index.html, which GitHub Pages serves directly.
  trailingSlash: true,
  // There is no image server on GitHub Pages.
  images: { unoptimized: true },
  // For addresses that Next.js does not prefix itself (public files, plain links).
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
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
