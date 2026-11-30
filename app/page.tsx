import type { Metadata } from "next";
import { InboxDemo } from "@/components/inbox-demo";
import { CampaignDemo } from "@/components/campaign-demo";
import { WorkflowDemo } from "@/components/workflow-demo";
import { Pricing } from "@/components/pricing";
import { Faq } from "@/components/faq";
import { appUrl } from "@/lib/config";
import { NotificationLink } from "@/components/notifications";
import Link from "next/link";

export const metadata: Metadata = {
  title: "WhatsApp Business API Platform",
  description:
    "Turn WhatsApp conversations into business growth with a shared team inbox, approved templates, campaigns and automation.",
};

export default function Home() {
  return (
    <main>
      <section className="hero section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">WhatsApp Business API platform</p>
            <h1>Turn WhatsApp conversations into business growth.</h1>
            <p className="hero-lead">
              Manage customer conversations, launch WhatsApp campaigns, automate responses,
              and build powerful chatbots — all from one platform.
            </p>
            <div className="actions">
              <NotificationLink className="button" href={appUrl} message="Opening Propingo to get started..." delay>Get started</NotificationLink>
              <Link className="text-link" href="/features">Explore features</Link>
            </div>
          </div>
          <InboxDemo />
        </div>
      </section>

      <section className="section" id="features">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">One connected workspace</p>
            <h2>From first message to follow-through.</h2>
          </div>
          <div className="feature-grid">
            {[
              ["Unified team inbox", "Assign conversations, add internal context and answer customers together."],
              ["WhatsApp campaigns", "Send approved templates to selected audiences and track delivery and engagement."],
              ["Chatbot automation", "Build menu-driven flows and hand conversations to a human agent when needed."],
              ["Message templates", "Manage marketing, utility and authentication templates with media and buttons."],
              ["Contact management", "Import contacts, organize audiences and keep customer context in one timeline."],
              ["REST API & webhooks", "Trigger messages and receive replies in systems that your team already uses."],
            ].map(([title, copy]) => (
              <article className="feature-card" key={title}>
                <span className="feature-index" aria-hidden="true">↗</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section demo-section" id="campaigns">
        <CampaignDemo />
      </section>

      <section className="section">
        <WorkflowDemo />
      </section>

      <section className="section" id="solutions">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Business solutions</p>
            <h2>Built around the way your customers buy and ask.</h2>
          </div>
          <div className="solution-grid">
            {[
              ["Real estate", "Qualify leads, share properties and schedule site visits."],
              ["E-commerce", "Confirm orders, share updates and assist repeat buyers."],
              ["Customer support", "Reduce response time and route questions to the right agent."],
              ["Marketing agencies", "Run organized campaigns and reports across client audiences."],
              ["Education", "Send admissions updates, course details and reminders."],
              ["Small & medium businesses", "Manage sales and support conversations without adding complexity."],
            ].map(([title, copy]) => (
              <article key={title} className="solution-card">
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section pricing-section" id="pricing">
        <Pricing />
      </section>

      <section className="section" id="faq">
        <Faq />
      </section>

      <section className="final-cta">
        <div className="container final-grid">
          <div>
            <p className="eyebrow">Start with Propingo</p>
            <h2>Bring every customer conversation closer.</h2>
          </div>
          <NotificationLink className="button button-light" href={appUrl} message="Opening Propingo to get started..." delay>Get started</NotificationLink>
        </div>
      </section>
    </main>
  );
}
