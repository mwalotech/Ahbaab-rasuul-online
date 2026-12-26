import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/", name: "Ahbaab Rasuul Online", short_name: "Ahbaab Rasuul",
    description: "Videos, audios, library and live sessions for the Ahbaab Rasuul community.",
    start_url: "/", scope: "/", display: "standalone",
    background_color: "#031503", theme_color: "#031503",
    icons: [
      { src: "/icons/192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Ahbaab TV", url: "/ahbaab-tv" },
      { name: "Audio", url: "/audios" },
      { name: "Library", url: "/library" },
    ],
  };
}
