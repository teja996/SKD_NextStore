import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: { // serverActions should be an object
      bodySizeLimit: "10mb", // bodySizeLimit should be nested within serverActions
    },
  },
};
export default nextConfig;

