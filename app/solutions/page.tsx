import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "WhatsApp Business Solutions",
  description: "Use Propingo for real estate, e-commerce, customer support, marketing agencies, education, and small businesses.",
  path: "/solutions",
});

const solutions = [
  ["Real estate", "/solutions/real-estate", "Qualify property leads, share listings and coordinate site visits."],
  ["E-commerce", "/solutions/ecommerce", "Manage product questions, order updates and repeat customer conversations."],
  ["Customer support", "/solutions/customer-support", "Assign questions to agents and automate routine support responses."],
  ["Marketing agencies", "/contact", "Organize campaigns and reports for different client audiences."],
  ["Education", "/contact", "Send admissions updates, course information and reminders."],
  ["Small & medium businesses", "/contact", "Keep sales and support conversations in one practical workspace."],
];

export default function SolutionsPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="inner-hero">
        <div className="container">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Solutions", path: "/solutions" }]} />
          <p className="eyebrow">Propingo solutions</p>
          <h1>WhatsApp communication for the way each business operates.</h1>
          <p className="section-lead">Choose a use case to see how conversations, campaigns and follow-ups can fit into the customer journey.</p>
        </div>
      </section>
      <section className="section">
        <div className="container overview-grid">
          {solutions.map(([title, href, copy]) => (
            <article className="overview-card" key={title}>
              <h2>{title}</h2>
              <p>{copy}</p>
              <Link className="text-link" href={href}>{href === "/contact" ? "Discuss this solution" : `Explore ${title.toLowerCase()}`}</Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
