import type { NextConfig } from "next";

const pages = process.env.PROJECT_PAGES === "1";
const basePath = pages ? "/ai-product-lab" : "";

const nextConfig: NextConfig = {
  ...(pages ? { output: "export", basePath, trailingSlash: true } : {}),
  reactStrictMode: true,
  env: { NEXT_PUBLIC_LAB_BASE: basePath },
};

export default nextConfig;
