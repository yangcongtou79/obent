import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  // Cloudflare で静的サイトとして公開するための設定
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
