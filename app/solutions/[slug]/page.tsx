import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InnerPage } from "@/components/inner-page";

import { solutions } from "@/lib/landing-pages";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(solutions).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (!Object.hasOwn(solutions, slug)) notFound();
  const { title, description } = solutions[slug as keyof typeof solutions];
  return pageMetadata({ title, description, path: `/solutions/${slug}` });
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!Object.hasOwn(solutions, slug)) notFound();
  const solution = solutions[slug as keyof typeof solutions];

  return (
    <InnerPage
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Solutions", path: "/solutions" },
        { name: solution.title, path: `/solutions/${slug}` },
      ]}
      eyebrow="Propingo solutions"
      {...solution}
    />
  );
}
