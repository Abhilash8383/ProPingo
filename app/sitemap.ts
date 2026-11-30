import type { MetadataRoute } from "next";
import { brand } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "", "/features", "/solutions", "/faq", "/pricing", "/contact", "/privacy-policy", "/terms-and-conditions",
    "/features/inbox", "/features/whatsapp-campaigns", "/features/chatbot",
    "/features/automation", "/features/message-templates",
    "/solutions/real-estate", "/solutions/ecommerce", "/solutions/customer-support",
  ];
  return routes.map((route) => ({
    url: `${brand.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
