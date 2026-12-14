import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const basePath = isProd ? "/jalal-portfolio" : "";

const nextConfig: NextConfig = {
  ...(isProd && { output: "export" }),
  basePath,
  // Exposed to the client for links to files in public/ (e.g. the CV)
  env: { BASE_PATH: basePath },
  assetPrefix: isProd ? "/jalal-portfolio/" : "",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
