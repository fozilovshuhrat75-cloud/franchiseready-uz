// Background videos and posters are served from jsDelivr (GitHub CDN), pinned to a commit.
const DEFAULT_MEDIA_BASE =
  "https://cdn.jsdelivr.net/gh/fozilovshuhrat75-cloud/franchiseready-uz@c462d282f74682357eb3828e08299cf7a2f955c7";
export const MEDIA_BASE = process.env.NEXT_PUBLIC_MEDIA_BASE ?? DEFAULT_MEDIA_BASE;
export const media = (name: string) => (MEDIA_BASE ? `${MEDIA_BASE.replace(/\/$/, "")}/${name}` : "");
