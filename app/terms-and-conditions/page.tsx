import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms and Conditions",
  description: "Terms and Conditions for ProPingo, operated by Prominds Digital Pvt Ltd.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="inner-hero">
        <div className="container">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Terms and Conditions", path: "/terms-and-conditions" }]} />
          <p className="eyebrow">Legal</p>
          <h1>Terms and Conditions</h1>
          <p className="section-lead">ProPingo by Prominds Digital Pvt Ltd · Last updated: 30 November 2026</p>
        </div>
      </section>
      <article className="section">
        <div className="container legal-content">
          <section>
            <h2>1. Acceptance</h2>
            <p>By using propingo.in you agree to these terms.</p>
          </section>

          <section>
            <h2>2. Service</h2>
            <p>ProPingo lets businesses connect their WhatsApp Business Account and message their customers.</p>
          </section>

          <section>
            <h2>3. Your accounts</h2>
            <p>You must have authority to connect the WhatsApp number. Keep your credentials safe. You are responsible for activity under your account.</p>
          </section>

          <section>
            <h2>4. WhatsApp and Meta rules</h2>
            <p>You must follow the <a href="https://www.whatsapp.com/legal/business-terms" rel="noopener noreferrer" target="_blank">WhatsApp Business Terms</a>, the <a href="https://business.whatsapp.com/policy" rel="noopener noreferrer" target="_blank">WhatsApp Business Messaging Policy</a>, and the <a href="https://www.facebook.com/terms.php" rel="noopener noreferrer" target="_blank">Meta Platform Terms</a>. Meta&apos;s applicable messaging fees and pricing are charged separately and billed by Meta.</p>
          </section>

          <section>
            <h2>5. Opt-in and acceptable use</h2>
            <p>You may message only people who have opted in. No spam, no illegal, deceptive or prohibited content. We may suspend accounts that break these rules or Meta&apos;s policies.</p>
          </section>

          <section>
            <h2>6. Your data</h2>
            <p>You own your data. You give us permission to process it only to provide the service, as set out in our <Link href="/privacy-policy">Privacy Policy</Link>.</p>
          </section>

          <section>
            <h2>7. Fees</h2>
            <p>Platform subscriptions are billed monthly: Launch ₹999/month, Scale ₹1,999/month, and Advance ₹2,999/month. Meta/WhatsApp messaging charges are separate and depend on the applicable Meta category and destination. Payments are due for the billing period shown in the application. Except where applicable law requires otherwise, platform fees paid for a billing period are not refundable after use of that period.</p>
          </section>

          <section>
            <h2>8. Availability and liability</h2>
            <p>The service is provided &quot;as is&quot;. We aren&apos;t liable for indirect losses or for outages of WhatsApp or Meta. Our total liability is limited to fees paid in the last 3 months.</p>
          </section>

          <section>
            <h2>9. Termination</h2>
            <p>You can stop at any time. We may suspend or end access for breaches of these terms.</p>
          </section>

          <section>
            <h2>10. Governing law</h2>
            <p>These terms are governed by the laws of India. Subject to mandatory law, disputes will be subject to the exclusive jurisdiction of the courts in Bhubaneswar, Odisha.</p>
          </section>

          <section>
            <h2>11. Contact</h2>
            <p>For support or legal questions, email <a href="mailto:hello@prominds.digital">hello@prominds.digital</a>. Prominds Digital Pvt Ltd, A-141, 2nd Floor, Saheed Nagar, Bhubaneswar, Odisha, India.</p>
          </section>
        </div>
      </article>
    </main>
  );
}
