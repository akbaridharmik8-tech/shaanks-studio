import type { NextConfig } from "next";

const pages = process.env.CF_PAGES === "1";

const nextConfig: NextConfig = {
  ...(pages ? { output: "export" as const } : {}),
  reactStrictMode: true,
  devIndicators: false,
  images: { unoptimized: pages, formats: ["image/webp", "image/avif"], qualities: [75, 90] },
  experimental: { agentUpgrade: "security" },
};

export default nextConfig;
