import type { NextConfig } from "next";

const config: NextConfig = {
  async redirects() {
    return [{ source: "/products", destination: "/contact#enquiry", permanent: false }];
  },
  devIndicators: false,
  turbopack: { root: process.cwd() },
};

export default config;
