import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Link from "next/link";

export const metadata = { title: "Services" };

const services = [
  ["01", "Websites & digital experiences", "Responsive websites and web applications with a clear customer journey.", "/web-design"],
  ["02", "Business software", "Custom portals, dashboards and internal tools built around defined workflows.", "/custom-software"],
  ["03", "AI assistants & document systems", "Bounded, reviewable AI features for approved content and document processes.", "/ai-solutions"],
  ["04", "WhatsApp CRM", "Enquiry capture and structured follow-up using approved communication tools.", "/whatsapp-crm"],
  ["05", "Workflow automation", "Connect repetitive business steps across the systems you already use.", "/automation"],
  ["06", "Brand & digital growth", "Brand foundations, SEO and campaigns with clearly scoped third-party costs.", "/digital-growth"],
];

export default function ServicesPage() {
  return (
    <div className="page">
      <Header />
      <main>
        <section className="page-hero">
          <div className="wrap page-hero-grid">
            <div><p className="eyebrow">Services / Digital systems</p><h1>Choose the problem to solve. Then shape the right tools.</h1></div>
            <p className="lead">Veloce brings design, software and process improvement together around the needs of your business.</p>
          </div>
        </section>
        <section className="section services-directory">
          <div className="wrap services-directory-layout">
            <aside className="services-directory-note">
              <p className="eyebrow eyebrow-light">How to start</p>
              <h2>Start with the work that needs to change.</h2>
              <p>We’ll help define the scope, dependencies and best next step before implementation begins.</p>
              <Link className="text-link" href="/contact">Discuss a requirement <span>↗</span></Link>
            </aside>
            <div className="services-directory-list">
              {services.map(([number, name, description, href]) => (
                <Link className="service-row" href={href} key={number}>
                  <span className="service-number">{number}</span>
                  <span className="service-row-copy"><b>{name}</b><small>{description}</small></span>
                  <span className="service-arrow" aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
