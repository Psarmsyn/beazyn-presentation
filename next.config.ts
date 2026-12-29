import type { NextConfig } from "next";

// Static export: the whole pitch runs from local files (no internet needed on the day).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  devIndicators: false,
};
export default nextConfig;
