import type { Metadata } from "next";
import { brand } from "@/lib/config";

const ogImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Propingo, a WhatsApp Business API platform for team inbox, campaigns, and chatbot automation",
};

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const socialTitle = `${title} | ${brand.name}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    robots: { "max-image-preview": "large" },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName: brand.name,
      type: "website",
      locale: "en_IN",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [{ url: ogImage.url, alt: ogImage.alt }],
    },
  };
}
