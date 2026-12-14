/* Base URL of background videos + posters. Default: files in public/media served by the site itself. */
export const MEDIA_BASE = process.env.NEXT_PUBLIC_MEDIA_BASE ?? "/media";
export const media = (name: string) => (MEDIA_BASE ? `${MEDIA_BASE.replace(/\/$/, "")}/${name}` : "");
