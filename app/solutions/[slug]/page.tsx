import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InnerPage } from "@/components/inner-page";

const solutions: Record<string, { title: string; description: string; details: string[] }> = {
  "real-estate": {
    title: "WhatsApp for real estate",
    description: "Qualify property enquiries, share listings and coordinate site visits from the same customer conversation.",
    details: ["Capture and organize lead information", "Send property updates through approved templates", "Assign enquiries to agents", "Automate viewing follow-ups"],
  },
  ecommerce: {
    title: "WhatsApp for e-commerce",
    description: "Support the customer journey from product question and order update to repeat purchase.",
    details: ["Share order and delivery updates", "Answer product questions in the team inbox", "Segment repeat and campaign audiences", "Automate routine customer updates"],
  },
  "customer-support": {
    title: "WhatsApp for customer support",
    description: "Bring customer questions into a shared inbox and route each conversation to the right agent.",
    details: ["Assign support conversations", "Add labels and internal context", "Build answer flows for frequent questions", "Hand chats to agents when automation is not enough"],
  },
};

export function generateStaticParams() {
  return Object.keys(solutions).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const solution = solutions[slug];
  if (!solution) return {};
  return { title: solution.title, description: solution.description, alternates: { canonical: `/solutions/${slug}` } };
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = solutions[slug];
  if (!solution) notFound();
  return <InnerPage breadcrumb="Solutions" eyebrow="Propingo solutions" title={solution.title} description={solution.description} details={solution.details} />;
}
