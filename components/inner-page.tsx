import Link from "next/link";
import { appUrl } from "@/lib/config";
import { NotificationLink } from "@/components/notifications";

export function InnerPage({
  breadcrumb,
  title,
  description,
  eyebrow,
  details,
}: {
  breadcrumb: string;
  title: string;
  description: string;
  eyebrow: string;
  details: string[];
}) {
  return (
    <main>
      <section className="inner-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span>/</span><span>{breadcrumb}</span>
          </nav>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="section-lead">{description}</p>
          <NotificationLink className="button" href={appUrl} message="Opening Propingo workspace..." delay>Get started</NotificationLink>
        </div>
      </section>
      <section className="section">
        <div className="container inner-content">
          <div>
            <p className="eyebrow">What you can manage</p>
            <h2>A practical workspace for everyday WhatsApp work.</h2>
          </div>
          <ul className="detail-list">
            {details.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
        </div>
      </section>
    </main>
  );
}
