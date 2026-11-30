import type { Metadata } from "next";
import Link from "next/link";
import { appUrl } from "@/lib/config";
import { NotificationLink } from "@/components/notifications";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get started with the Propingo WhatsApp Business API platform.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main>
      <section className="inner-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>Contact</span></nav>
          <p className="eyebrow">Get started</p>
          <h1>Move your WhatsApp conversations into Propingo.</h1>
          <p className="section-lead">Open the application workspace to create an account or access your existing account.</p>
          <NotificationLink className="button" href={appUrl} message="Opening the Propingo application..." delay>Open Propingo</NotificationLink>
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
