import type { NextConfig } from "next";

// Set by .github/workflows/pages.yml. GitHub Pages only serves static files,
// from a subfolder named after the repository.
const forPages = process.env.GITHUB_PAGES === "true";
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: forPages ? "export" : undefined,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: {
    unoptimized: forPages,
    // Lets photo addresses end in ?v=..., so edited photos are not served from cache
    localPatterns: [{ pathname: "/template/**" }],
  },
};

export default nextConfig;
