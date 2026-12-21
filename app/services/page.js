import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { LocalizedContent } from "../../components/LocalizedContent";
import { createLocalizedMetadata } from "../../lib/locale-metadata.js";

export async function generateMetadata() {
  return createLocalizedMetadata("Services");
}

const services = [
  ["01", "Websites & digital experiences", "Business websites, landing pages and responsive web applications built around a clear customer journey.", "/web-design"],
  ["02", "Custom software", "Portals, dashboards and internal tools shaped around defined roles, records and operating decisions.", "/custom-software"],
  ["03", "AI-assisted services", "Bounded assistants and document workflows with approved content, human review and visible limitations.", "/ai-solutions"],
  ["04", "WhatsApp CRM", "Enquiry capture, team assignment and structured follow-up using approved communication tools.", "/whatsapp-crm"],
  ["05", "Workflow automation", "Connected steps across the systems your team already uses, with exceptions kept visible.", "/automation"],
  ["06", "Brand & digital growth", "Brand foundations, search and campaign work with clearly separated scope and third-party costs.", "/digital-growth"],
];

export default function ServicesPage() {
  return (
    <LocalizedContent>
      <div className="page">
        <Header />
        <main>
          <section className="page-hero">
            <div className="wrap page-hero-grid">
              <div><p className="eyebrow">Services / Digital systems</p><h1>Choose the problem to solve. Then choose the tools.</h1></div>
              <p className="lead">Veloce brings design, software and process improvement together around the needs of your business.</p>
            </div>
          </section>

          <section className="section services-directory">
            <div className="wrap services-directory-layout">
              <aside className="services-directory-note">
                <p className="eyebrow eyebrow-light">How to start</p>
                <h2>Start with the work that needs to change.</h2>
                <p>We’ll help define the scope, dependencies and most useful next step before implementation begins.</p>
                <Link className="text-link" href="/contact">Discuss a requirement <span aria-hidden="true">↗</span></Link>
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

          <section className="section section-dark">
            <div className="wrap cta-grid">
              <div><p className="eyebrow eyebrow-light">Project enquiry</p><h2>Not sure which service fits? Start with the current friction.</h2></div>
              <Link className="button button-light" href="/contact">Talk through the problem <span aria-hidden="true">↗</span></Link>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </LocalizedContent>
  );
}
