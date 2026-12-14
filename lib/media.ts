// Background videos and posters are served from jsDelivr (GitHub CDN), pinned to a commit.
const DEFAULT_MEDIA_BASE =
  "https://cdn.jsdelivr.net/gh/fozilovshuhrat75-cloud/franchiseready-uz@7b2fb59daf7dd96a1dfd2ab6f219b266c325b97b";
export const MEDIA_BASE = process.env.NEXT_PUBLIC_MEDIA_BASE ?? DEFAULT_MEDIA_BASE;
export const media = (name: string) => (MEDIA_BASE ? `${MEDIA_BASE.replace(/\/$/, "")}/${name}` : "");
