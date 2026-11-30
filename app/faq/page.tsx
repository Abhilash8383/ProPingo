import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/faq";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers about Propingo, WhatsApp Business API setup, campaigns, team inboxes, automation and pricing.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <main>
      <section className="inner-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>FAQ</span></nav>
          <p className="eyebrow">Common questions</p>
          <h1>Propingo, pricing and WhatsApp API questions.</h1>
        </div>
      </section>
      <section className="section faq-page">
        <Faq />
      </section>
    </main>
  );
}
