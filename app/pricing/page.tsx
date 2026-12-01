import type { Metadata } from "next";
import { Pricing } from "@/components/pricing";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Pricing",
  description: "Compare Propingo Launch at ₹999, Scale at ₹1,999, and Advance at ₹2,999 per month. Meta messaging charges are separate.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="inner-hero">
        <div className="container">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }]} />
          <p className="eyebrow">Plans and billing</p>
          <h1>Choose the Propingo plan for your team.</h1>
          <p className="section-lead">Compare team sizes, contact limits and automation features across Launch, Scale and Advance.</p>
        </div>
      </section>
      <section className="section pricing-section"><Pricing /></section>
    </main>
  );
}
