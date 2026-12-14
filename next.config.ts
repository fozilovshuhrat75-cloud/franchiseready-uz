import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/", destination: "/uz", permanent: false }, { source: "/:lang(uz|ru|en)/members", destination: "/:lang/rating", permanent: true }];
  },
};

export default nextConfig;
