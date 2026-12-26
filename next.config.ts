import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  images: { formats: ["image/webp", "image/avif"], qualities: [75, 90] },
  experimental: { agentUpgrade: "security" },
};

export default nextConfig;
