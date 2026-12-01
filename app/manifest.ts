import type { MetadataRoute } from "next";
import { brand } from "@/lib/config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Propingo",
    short_name: "Propingo",
    description: "WhatsApp Business API platform for team inbox, campaigns, and chatbot automation.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#fffdfa",
    theme_color: brand.orange,
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/apple-touch-icon.png", sizes: "180x180", type: "image/png", purpose: "any" },
    ],
  };
}
