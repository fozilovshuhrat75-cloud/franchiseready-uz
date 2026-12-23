import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/", destination: "/uz", permanent: false }, { source: "/:lang(uz|ru|en)/members", destination: "/:lang/rating", permanent: true },
      /* sample brands removed 2026-12-23: their old pages go to the rating */
      { source: "/:lang(uz|ru|en)/rating/:id(choyxona-plus|gul-beauty|bilim-lab|fitzone|somsa-house|kids-english|toza-servis|lavash-express|non-market|smart-robotics|burger-point)", destination: "/:lang/rating", permanent: false }];
  },
};

export default nextConfig;
