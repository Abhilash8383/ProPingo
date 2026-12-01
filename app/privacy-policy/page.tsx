import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "Privacy Policy for ProPingo, operated by Prominds Digital Pvt Ltd.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="inner-hero">
        <div className="container">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Privacy Policy", path: "/privacy-policy" }]} />
          <p className="eyebrow">Legal</p>
          <h1>Privacy Policy</h1>
          <p className="section-lead">ProPingo by Prominds Digital Pvt Ltd · Last updated: 30 November 2026</p>
        </div>
      </section>
      <article className="section">
        <div className="container legal-content">
          <section>
            <h2>1. Who we are</h2>
            <p>ProPingo (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is operated by Prominds Digital Pvt Ltd, A-141, 2nd Floor, Saheed Nagar, Bhubaneswar, Odisha, India. For privacy questions or requests, contact <a href="mailto:hello@prominds.digital">hello@prominds.digital</a>.</p>
          </section>

          <section>
            <h2>2. Data we collect</h2>
            <ul>
              <li>Account data: name, email, phone number, business name.</li>
              <li>WhatsApp data you connect: WhatsApp Business Account ID, phone number ID, access tokens, message templates, contacts, and message content and delivery status.</li>
              <li>Usage and technical data: IP address, device, logs.</li>
            </ul>
          </section>

          <section>
            <h2>3. How we use it</h2>
            <p>To provide the service: connect your WhatsApp number, send and receive messages, run broadcasts, and show analytics. We also use it for security, support and billing. We do not sell your data and do not use WhatsApp data for advertising.</p>
          </section>

          <section>
            <h2>4. Sharing</h2>
            <p>We share data only with Meta/WhatsApp to deliver messages, and with hosting and infrastructure providers working for us under confidentiality. We share it with authorities only if the law requires.</p>
          </section>

          <section>
            <h2>5. Meta platform data</h2>
            <p>Data received from Meta is used only to provide features you asked for. It is not transferred to data brokers or used for surveillance.</p>
          </section>

          <section>
            <h2>6. Retention and deletion</h2>
            <p>We keep account data while your account is active and as needed to provide the service or meet legal obligations. You can email <a href="mailto:hello@prominds.digital">hello@prominds.digital</a> to request account and data deletion. We delete eligible data within 30 days, except records the law requires us to keep. You can disconnect WhatsApp at any time, which revokes our access tokens.</p>
          </section>

          <section>
            <h2>7. Security</h2>
            <p>Encryption in transit, access controls, and encrypted token storage.</p>
          </section>

          <section>
            <h2>8. Your rights</h2>
            <p>Subject to applicable law, you may request access, correction, deletion or withdrawal of consent. For India data-protection requests, contact <a href="mailto:hello@prominds.digital">hello@prominds.digital</a>. We may need to verify your identity before responding.</p>
          </section>

          <section>
            <h2>9. Children</h2>
            <p>The service is not for anyone under 18.</p>
          </section>

          <section>
            <h2>10. Changes</h2>
            <p>We&apos;ll post updates on this page.</p>
          </section>
        </div>
      </article>
    </main>
  );
}
