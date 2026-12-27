import type { NextConfig } from "next";

const repo = "FlagsGame";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  basePath: `/${repo}`,
  env: { NEXT_PUBLIC_BASE_PATH: `/${repo}` },
  assetPrefix: `/${repo}/`,
};

export default nextConfig;
