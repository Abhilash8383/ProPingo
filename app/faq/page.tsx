import type { Metadata } from "next";
import { Faq } from "@/components/faq";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { faqJsonLd } from "@/lib/faqs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description: "Answers about Propingo, WhatsApp Business API setup, campaigns, team inboxes, chatbot automation, and monthly pricing.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={faqJsonLd()} />
      <section className="inner-hero">
        <div className="container">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq" }]} />
          <p className="eyebrow">Common questions</p>
          <h1>Propingo, pricing and WhatsApp API questions.</h1>
        </div>
      </section>
      <section className="section">
        <div className="container faq-page">
          <Faq standalone />
        </div>
      </section>
    </main>
  );
}
