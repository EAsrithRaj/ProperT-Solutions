import type { NextConfig } from "next";
import { widths } from "./src/image-widths.json";

const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  // Avoid a stale task reference on dev-server restarts. Keep production caching enabled.
  experimental: { turbopackFileSystemCacheForDev: false },
  images: {
    loader: "custom",
    loaderFile: "./src/image-loader.ts",
    deviceSizes: [...widths.slice(1), 1920],
    imageSizes: [widths[0]],
  },
  devIndicators: false,
};

export default config;
