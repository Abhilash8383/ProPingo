import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="inner-hero">
        <div className="container">
          <h1>Page not found</h1>
          <p className="section-lead">Go back to the homepage or explore Propingo’s WhatsApp Business tools.</p>
          <div className="actions">
            <Link className="button" href="/">Back to homepage</Link>
            <Link className="text-link" href="/features">Explore features</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
