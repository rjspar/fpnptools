import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/api/files/[name]": ["./src/content/files/**"],
    "/visie": ["./src/content/visie/**"],
  },
};

export default nextConfig;
