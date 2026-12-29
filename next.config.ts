import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Lets photo addresses end in ?v=..., so edited photos are not served from cache
    localPatterns: [{ pathname: "/template/**" }],
  },
};

export default nextConfig;
