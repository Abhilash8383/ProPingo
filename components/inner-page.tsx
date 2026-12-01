import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { appUrl } from "@/lib/config";
export function InnerPage({
  breadcrumbs,
  title,
  description,
  eyebrow,
  heading,
  example,
  details,
  related,
}: {
  breadcrumbs: { name: string; path: string }[];
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  example: string;
  details: string[];
  related: { path: string; label: string };
}) {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="inner-hero">
        <div className="container">
          <Breadcrumbs items={breadcrumbs} />
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="section-lead">{description}</p>
          <a className="button" href={appUrl}>Get started</a>
        </div>
      </section>
      <section className="section">
        <div className="container inner-content">
          <div>
            <h2>{heading}</h2>
            <p className="section-lead">{example}</p>
            <Link className="text-link" href={related.path}>{related.label}</Link>
          </div>
          <ul className="detail-list">
            {details.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
        </div>
      </section>
    </main>
  );
}
