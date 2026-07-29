import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ["octane"],
  },
  turbopack: {
    rules: {
      "*.tsrx": {
        loaders: ["@octanejs/rspack-plugin/loader"],
        as: "*.tsx",
      },
    },
  },
  webpack: (config) => {
    config.module.rules.push({
      test: /\.(ts|tsx|tsrx)$/,
      use: [
        {
          loader: "@octanejs/rspack-plugin/loader",
        },
      ],
    });
    return config;
  },
};

export default nextConfig;
