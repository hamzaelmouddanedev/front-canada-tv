import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/lib/site";
import { THEME_BG } from "@/lib/theme";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    start_url: "/",
    display: "browser",
    background_color: THEME_BG.dark,
    theme_color: THEME_BG.dark,
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
