import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* /uz/verify/FSA-2026-0001 is the registry page with that certificate opened (components/Registry.tsx reads the number) */
  async rewrites() {
    return [{ source: "/:lang(uz|ru|en)/verify/:no", destination: "/:lang/verify" }];
  },
  async redirects() {
    return [{ source: "/", destination: "/uz", permanent: false },
      /* certificate QR codes point to fsa.uz/verify/<number> */
      { source: "/verify", destination: "/uz/verify", permanent: false }, { source: "/verify/:no", destination: "/uz/verify/:no", permanent: false },
      { source: "/:lang(uz|ru|en)/members", destination: "/:lang/rating", permanent: true },
      /* sample brands removed 2026-12-23: their old pages go to the rating */
      { source: "/:lang(uz|ru|en)/rating/:id(choyxona-plus|gul-beauty|bilim-lab|fitzone|somsa-house|kids-english|toza-servis|lavash-express|non-market|smart-robotics|burger-point)", destination: "/:lang/rating", permanent: false }];
  },
};

export default nextConfig;
