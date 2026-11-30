import type { Metadata } from "next";
import Link from "next/link";
import { Pricing } from "@/components/pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Compare Propingo Launch, Scale and Advance monthly plans. Platform fees and Meta messaging charges are separate.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <main>
      <section className="inner-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>Pricing</span></nav>
          <p className="eyebrow">Plans and billing</p>
          <h1>Choose the Propingo plan for your team.</h1>
          <p className="section-lead">Compare the exact monthly plan limits and included features in the reference set.</p>
        </div>
      </section>
      <section className="section pricing-section"><Pricing /></section>
    </main>
  );
}
