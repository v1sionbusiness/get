import type { NextConfig } from "next";

// Static export for GitHub Pages (project site served at /get/).
// No server, no API routes — everything runs in the browser.
const isPages = process.env.NEXT_PUBLIC_DEPLOY_TARGET === "pages";

const nextConfig: NextConfig = {
  ...(isPages
    ? {
        output: "export" as const,
        basePath: "/get",
        assetPrefix: "/get/",
        trailingSlash: true,
        images: { unoptimized: true },
        // Inlined into the client bundle so data.ts asset() can prefix
        // manually-built image paths (next/image unoptimized doesn't).
        env: { NEXT_PUBLIC_BASE_PATH: "/get" },
      }
    : { output: "standalone" as const }),
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
