import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [70, 75],
    deviceSizes: [640, 828, 1080, 1280, 1920],
    imageSizes: [320, 400, 600],
  },
};

export default nextConfig;
