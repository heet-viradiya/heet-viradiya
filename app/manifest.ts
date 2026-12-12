import type { MetadataRoute } from "next";
import { PROFILE } from "@/data/portfolio";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${PROFILE.name} — ${PROFILE.role}`,
    short_name: PROFILE.name,
    description: PROFILE.summary,
    start_url: "/",
    display: "standalone",
    background_color: "#14181b",
    theme_color: "#14181b",
    categories: ["portfolio", "technology", "software"],
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
