import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ahbaab Rasuul Online", short_name: "Ahbaab", start_url: "/", display: "standalone",
    background_color: "#000000", theme_color: "#000000",
    icons: [192, 512].map((s) => ({ src: `/icons/${s}.png`, sizes: `${s}x${s}`, type: "image/png" })),
  };
}
