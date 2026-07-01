import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/Pro5",
  images: {
    unoptimized: true,
  },
  reactCompiler: true,
};

export default nextConfig;
