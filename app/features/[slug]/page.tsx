import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InnerPage } from "@/components/inner-page";

const features: Record<string, { title: string; description: string; details: string[] }> = {
  inbox: {
    title: "WhatsApp team inbox",
    description: "Give every customer conversation a clear owner. Assign chats, add context and keep sales and support work in one shared workspace.",
    details: ["Assign and track conversations across team members", "Keep customer messages and replies in one timeline", "Use conversation labels and lead assignment", "See message delivery and read status"],
  },
  "whatsapp-campaigns": {
    title: "WhatsApp campaign management",
    description: "Create campaigns around approved templates, selected audiences and measurable delivery and engagement.",
    details: ["Manage approved message templates", "Segment contacts for targeted broadcasts", "Schedule campaign sends", "Monitor delivery, read and reply activity"],
  },
  chatbot: {
    title: "WhatsApp chatbot software",
    description: "Use a no-code chatbot builder to answer common questions, present choices and route a customer to the right team.",
    details: ["Build menu-based chatbot flows", "Present interactive response choices", "Apply conditions to customer selections", "Hand conversations over to a human agent"],
  },
  automation: {
    title: "WhatsApp automation platform",
    description: "Automate follow-ups and routine workflow steps while keeping important conversations visible to the team.",
    details: ["Create automated follow-up sequences", "Trigger multi-step workflows", "Route leads to team members", "Connect API and webhook actions on Advance"],
  },
  "message-templates": {
    title: "WhatsApp message templates",
    description: "Organize the templates you need to start conversations and send useful updates through Meta's WhatsApp Business Platform.",
    details: ["Marketing templates for promotions and outreach", "Utility templates for transactions and account updates", "Authentication templates for verification", "Media headers and interactive response buttons"],
  },
};

export function generateStaticParams() {
  return Object.keys(features).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const feature = features[slug];
    if (!feature) return {};
    return { title: feature.title, description: feature.description, alternates: { canonical: `/features/${slug}` } };
  });
}

export default async function FeaturePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const feature = features[slug];
  if (!feature) notFound();
  return <InnerPage breadcrumb="Features" eyebrow="Propingo features" title={feature.title} description={feature.description} details={feature.details} />;
}
