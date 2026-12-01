import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { pageMetadata } from "@/lib/seo";
import { appUrl } from "@/lib/config";
export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Get started with the Propingo WhatsApp Business API platform.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="inner-hero">
        <div className="container">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />
          <p className="eyebrow">Get started</p>
          <h1>Move your WhatsApp conversations into Propingo.</h1>
          <p className="section-lead">Open the application workspace to create an account or access your existing account.</p>
          <a className="button" href={appUrl}>Open Propingo</a>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="contact-card">
            <h2>Application and privacy support</h2>
            <p>Use the Propingo application for account setup and workspace access. Sign-in and account actions are handled at app.propingo.in.</p>
            <p>
              <strong>Email:</strong>{" "}
              <a href="mailto:hello@prominds.digital">hello@prominds.digital</a>
            </p>
            <p>
              <strong>Address:</strong> Prominds Digital Pvt Ltd, A-141, 2nd Floor, Saheed Nagar, Bhubaneswar, Odisha, India
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
