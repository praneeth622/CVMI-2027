import type { MetadataRoute } from "next";
import { conference } from "@/content/conference";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${conference.shortName} — ${conference.fullName}`,
    short_name: conference.shortName,
    description: conference.description,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#8a0225",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
