import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  reactCompiler: true,
  turbopack: {
    root: __dirname,
  },
  experimental: {
    // A restored .next/cache can serve stale compiled CSS, so build from scratch.
    turbopackFileSystemCacheForBuild: false,
  },
};

export default nextConfig;
