import type { MetadataRoute } from "next";
import { brand } from "@/lib/config";
import { features, solutions } from "@/lib/landing-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/", "/features", "/solutions", "/pricing", "/faq", "/contact",
    "/privacy-policy", "/terms-and-conditions",
    ...Object.keys(features).map((slug) => `/features/${slug}`),
    ...Object.keys(solutions).map((slug) => `/solutions/${slug}`),
  ];

  return routes.map((path) => ({ url: new URL(path, brand.url).href }));
}
