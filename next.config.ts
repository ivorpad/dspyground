import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  output: "standalone",
  // Don't use __dirname for outputFileTracingRoot as it creates absolute paths
  // that get baked into the build from the build machine
  // outputFileTracingRoot: path.join(__dirname, "../../"),
  eslint: {
    // Don't fail build on pre-existing lint errors
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Don't fail build on pre-existing type errors
    ignoreBuildErrors: true,
  },
  webpack: (config, { isServer }) => {
    if (isServer) {
      // Allow loading modules from user's project
      config.externals = [...(config.externals || [])];

      // Mark jiti as external to prevent webpack from bundling it with absolute paths
      // This allows jiti to be resolved at runtime from node_modules
      config.externals.push({
        jiti: 'commonjs jiti'
      });
    }
    return config;
  },
};

export default nextConfig;
