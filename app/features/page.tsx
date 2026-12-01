import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "WhatsApp Business Features",
  description: "Explore the Propingo team inbox, WhatsApp campaigns, chatbot automation, message templates, and contact management.",
  path: "/features",
});

const features = [
  ["Team inbox", "/features/inbox", "Manage every customer conversation from one shared WhatsApp workspace.", "inbox"],
  ["WhatsApp campaigns", "/features/whatsapp-campaigns", "Create template campaigns, select audiences and measure engagement.", "campaign"],
  ["Chatbot & automation", "/features/chatbot", "Build chatbot flows, automate follow-ups and hand conversations to your team.", "automation"],
  ["Message templates", "/features/message-templates", "Manage marketing, utility and authentication templates.", "templates"],
];

function FeaturePreview({ type }: { type: string }) {
  if (type === "inbox") {
    return (
      <div className="feature-preview inbox-preview" aria-label="Team inbox preview">
        <div className="preview-sidebar">
          <span className="preview-logo">P</span>
          <b>Inbox</b>
          <div className="preview-conversation active"><i>PS</i><span><b>Priya Shah</b><small>Delivery address?</small></span></div>
          <div className="preview-conversation"><i>RM</i><span><b>Rohan Mehta</b><small>Size available?</small></span></div>
          <div className="preview-conversation"><i>AR</i><span><b>Aditi Rao</b><small>Payment done</small></span></div>
        </div>
        <div className="preview-chat">
          <div className="preview-chat-head"><i>PS</i><span><b>Priya Shah</b><small>Active now</small></span></div>
          <div className="preview-bubble in">Can I change my delivery address?</div>
          <div className="preview-bubble out">Yes, share the new address here.</div>
          <div className="preview-composer">Write a reply...</div>
        </div>
      </div>
    );
  }

  if (type === "campaign") {
    return (
      <div className="feature-preview campaign-preview" aria-label="WhatsApp campaign preview">
        <div className="preview-report-head"><b>Weekend sale</b><span>2,400 sent</span></div>
        <div className="preview-metrics">
          <div><span>Delivered</span><b>88%</b><i style={{ width: "88%" }} /></div>
          <div><span>Read</span><b>62%</b><i style={{ width: "62%" }} /></div>
          <div><span>Replied</span><b>13%</b><i style={{ width: "13%" }} /></div>
        </div>
      </div>
    );
  }

  if (type === "automation") {
    return (
      <div className="feature-preview automation-preview" aria-label="Chatbot automation workflow preview">
        <div className="automation-line line-one" />
        <div className="automation-line line-two" />
        <div className="automation-node start"><span>1</span><b>Customer message</b></div>
        <div className="automation-node bot"><span>2</span><b>Chatbot reply</b></div>
        <div className="automation-node choice"><span>3</span><b>Customer choice</b></div>
        <div className="automation-node handover"><span>4</span><b>Agent handover</b></div>
      </div>
    );
  }

  return (
    <div className="feature-preview template-preview" aria-label="WhatsApp template preview">
      <div className="template-phone">
        <div className="template-phone-head"><span>Propingo Store</span><small>Business account</small></div>
        <div className="template-message">
          <span className="template-media" />
          <b>Weekend offers are live</b>
          <p>Shop your favourites and get free delivery.</p>
          <span className="template-action">View products</span>
          <span className="template-action">Not now</span>
        </div>
      </div>
    </div>
  );
}

export default function FeaturesPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="inner-hero">
        <div className="container">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Features", path: "/features" }]} />
          <p className="eyebrow">Propingo features</p>
          <h1>Everything needed to manage WhatsApp conversations.</h1>
          <p className="section-lead">Explore the inbox, campaign, automation and template tools available across the platform.</p>
        </div>
      </section>
      <section className="section">
        <div className="container overview-grid feature-overview-grid">
          {features.map(([title, href, copy, type]) => (
            <article className="overview-card feature-overview-card" key={title}>
              <FeaturePreview type={type} />
              <div className="feature-overview-copy">
                <h2>{title}</h2>
                <p>{copy}</p>
                <Link className="text-link" href={href}>Explore {title.toLowerCase()}</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
