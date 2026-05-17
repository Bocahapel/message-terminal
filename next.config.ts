import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Required for Electron production builds (static export)
  output: "export",
  // Disable image optimization (not supported in static export)
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
