import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Link from "next/link";

import { createLocalizedMetadata } from "../../lib/locale-metadata.js";
import { LocalizedContent } from "../../components/LocalizedContent";

export async function generateMetadata(){return createLocalizedMetadata("Business Automation");}

const stages = [
  ["01", "Trigger", "An approved form or business event starts the flow."],
  ["02", "Transform", "The data is validated and shaped for the receiving tool."],
  ["03", "Route", "A notification or record goes to the agreed destination."],
  ["04", "Review", "Exceptions remain visible for a person to handle."],
];

const services = [
  ["Quote PDF engine", "AED 899", "Generate proposal documents from approved structured information."],
  ["Renewal reminders", "AED 1,299", "Schedule follow-up for verified records and agreed dates."],
  ["Custom Make or n8n workflow", "From AED 750", "A bespoke flow scoped around available accounts and provider limits."],
];

export default function Page() {
  return (
    <div><Header /><LocalizedContent><main>
      <section className="page-hero"><div className="wrap page-hero-grid"><div><p className="eyebrow">Business automation</p><h1>Reduce repetitive work between your systems.</h1></div><p className="lead">Enquiry workflows, document processing, notifications and data synchronization built around available APIs and permissions.</p></div></section>
      <section className="section automation-section"><div className="wrap"><div className="section-head"><div><p className="eyebrow">A workflow, made explicit</p><h2>Move information once. Keep the process visible.</h2></div><p className="process-intro">The exact tools and safeguards depend on your current systems and access.</p></div><ol className="automation-sequence">{stages.map(([number, title, copy]) => <li key={number}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol></div></section>
      <section className="section section-soft"><div className="wrap solution-layout"><div><p className="eyebrow">Proposed starting scopes</p><h2>Automate a defined task first.</h2><p className="detail-copy">Final fees depend on access, platform costs and the number of steps to be supported.</p></div><div className="solution-lines">{services.map(([name, price, description], index) => <article className="solution-line" key={name}><span>0{index + 1}</span><div><h3>{name}</h3><p>{description}</p></div><b>{price}</b></article>)}</div></div></section>
      <section className="section"><div className="wrap cta-grid"><div><p className="eyebrow">Automation project</p><h2>Map the process before selecting the platform.</h2></div><Link className="button" href="/quote">Configure an estimate</Link></div></section>
    </main></LocalizedContent><Footer /></div>
  );
}
