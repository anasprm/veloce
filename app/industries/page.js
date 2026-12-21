import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Link from "next/link";

import { createLocalizedMetadata } from "../../lib/locale-metadata.js";
import { LocalizedContent } from "../../components/LocalizedContent";

export async function generateMetadata(){return createLocalizedMetadata("Industries");}

const industries = [
  ["Typing centres", "Service information, document checklists and clear enquiry routes."],
  ["PRO & visa firms", "Case follow-up, customer records and document workflows."],
  ["Document clearing", "Service discovery, enquiry capture and status communication."],
  ["Business setup offices", "Consultation requests, package information and onboarding."],
  ["General SMEs", "Websites, internal tools and connected business operations."],
];

export default function Page() {
  return (
    <div><Header /><LocalizedContent><main>
      <section className="page-hero"><div className="wrap page-hero-grid"><div><p className="eyebrow">Industry solutions</p><h1>Digital requirements shaped by how your sector operates.</h1></div><p className="lead">Start with the services, customer questions and repeated work that define your day-to-day operations.</p></div></section>
      <section className="section industries-section"><div className="wrap industries-layout"><div><p className="eyebrow">Areas of focus</p><h2>Understand the service before designing the system.</h2><p className="detail-copy">The examples below are starting points for discovery, not claims of existing client deployments or regulatory expertise.</p><Link className="text-link" href="/contact">Talk through your process <span>↗</span></Link></div><ol className="industry-directory">{industries.map(([name, description], index) => <li key={name}><span>0{index + 1}</span><div><h3>{name}</h3><p>{description}</p></div><b aria-hidden="true">↗</b></li>)}</ol></div></section>
    </main></LocalizedContent><Footer /></div>
  );
}
