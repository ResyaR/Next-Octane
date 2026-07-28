import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ["octanejs"],
  },
};

export default nextConfig;
