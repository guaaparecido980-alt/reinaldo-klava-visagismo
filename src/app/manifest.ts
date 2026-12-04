import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Reinaldo Klava, visagismo masculino",
    short_name: "Reinaldo Klava",
    start_url: "/",
    display: "standalone",
    background_color: "#e4e6e3",
    theme_color: "#0f1626",
    lang: "pt-BR",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
