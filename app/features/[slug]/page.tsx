import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InnerPage } from "@/components/inner-page";

import { features } from "@/lib/landing-pages";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(features).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (!Object.hasOwn(features, slug)) notFound();
  const { title, description } = features[slug as keyof typeof features];
  return pageMetadata({ title, description, path: `/features/${slug}` });
}

export default async function FeaturePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!Object.hasOwn(features, slug)) notFound();
  const feature = features[slug as keyof typeof features];

  return (
    <InnerPage
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Features", path: "/features" },
        { name: feature.title, path: `/features/${slug}` },
      ]}
      eyebrow="Propingo features"
      {...feature}
    />
  );
}
