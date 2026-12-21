import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Link from "next/link";

import { createLocalizedMetadata } from "../../lib/locale-metadata.js";
import { LocalizedContent } from "../../components/LocalizedContent";

export async function generateMetadata(){return createLocalizedMetadata("AI Solutions");}

const offers = [
  ["01", "AI Web Concierge", "Website knowledge assistance based on client-approved content.", "AED 699"],
  ["02", "AI WhatsApp Receptionist", "A scoped reception workflow dependent on provider approval and account access.", "AED 1,599"],
  ["03", "AI Document OCR Suite", "Document processing defined around required fields and human review.", "From AED 2,999"],
];

export default function Page() {
  return (
    <div><Header /><LocalizedContent><main>
      <section className="page-hero"><div className="wrap page-hero-grid"><div><p className="eyebrow">AI solutions</p><h1>AI assistance for clearly defined business questions.</h1></div><p className="lead">Knowledge assistants, document workflows and internal tools with visible limitations and human review where appropriate.</p></div></section>
      <section className="section"><div className="wrap detail-grid"><div><p className="eyebrow">Start with a bounded process</p><h2>Choose what the system should help with—and where people stay in control.</h2></div><div className="detail-copy"><p>Possible scope includes approved website knowledge, internal document search, structured customer support assistance and document-processing workflows.</p><p>AI results must not be presented as authoritative for immigration, legal or identity verification decisions. Sensitive information requires suitable access controls and escalation to a human.</p></div></div></section>
      <section className="section section-soft"><div className="wrap solution-layout"><div><p className="eyebrow">Proposed service scopes</p><h2>Match the tool to the task.</h2><p className="detail-copy">Prices are proposed starting points; availability, provider fees and final scope require confirmation.</p></div><div className="solution-lines">{offers.map(([number, name, description, price]) => <article className="solution-line" key={number}><span>{number}</span><div><h3>{name}</h3><p>{description}</p></div><b>{price}</b></article>)}</div></div></section>
      <section className="section section-dark"><div className="wrap detail-grid"><div><p className="eyebrow eyebrow-light">Safety & review</p><h2>Human review is part of the design.</h2></div><div className="detail-copy"><p>Define data access, retention, confidence thresholds and escalation before connecting a model to customer or business workflows.</p></div></div></section>
      <section className="section"><div className="wrap cta-grid"><div><p className="eyebrow">Discuss an AI project</p><h2>Define the data, controls and review process first.</h2></div><Link className="button" href="/quote">Configure an estimate</Link></div></section>
    </main></LocalizedContent><Footer /></div>
  );
}
