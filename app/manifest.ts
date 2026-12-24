import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FSA — Franshiza Standartlari Assotsiatsiyasi",
    short_name: "FSA.UZ",
    description: "Franshizalarning mustaqil reytingi va standarti: MOS-F baholash, sertifikatlash va bozor tadqiqoti.",
    start_url: "/uz",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#171717",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
