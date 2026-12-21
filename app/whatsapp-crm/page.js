import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Link from "next/link";

import { createLocalizedMetadata } from "../../lib/locale-metadata.js";
import { LocalizedContent } from "../../components/LocalizedContent";

export async function generateMetadata(){return createLocalizedMetadata("WhatsApp CRM");}

const stages = [
  ["01", "Capture", "Collect an enquiry through an approved website or communication entry point."],
  ["02", "Assign", "Create a record and route it to the agreed team member."],
  ["03", "Follow up", "Track the next action without implying that a message was sent automatically."],
  ["04", "Resolve", "Record the outcome and keep the case history available to the team."],
];

const tiers = [
  ["WA Starter", "AED 799", "Lead capture and a practical starter workflow."],
  ["WA Team CRM", "AED 1,499", "Pipeline, assignment and follow-up coordination."],
  ["WA PRO Enterprise", "AED 2,499", "Broader workflow and integration scope."],
];

export default function Page() {
  return (
    <div><Header /><LocalizedContent><main>
      <section className="page-hero"><div className="wrap page-hero-grid"><div><p className="eyebrow">WhatsApp CRM</p><h1>Organise enquiries and follow-up work.</h1></div><p className="lead">Website lead capture, CRM records, approved notifications and a structured follow-up process for a team.</p></div></section>
      <section className="section crm-process-section"><div className="wrap"><div className="section-head"><div><p className="eyebrow">Example operating flow</p><h2>Keep each enquiry moving with clear ownership.</h2></div><p className="process-intro">The exact stages and tools depend on your approved provider and team responsibilities.</p></div><ol className="automation-sequence">{stages.map(([number, title, copy]) => <li key={number}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol><p className="crm-disclaimer">A WhatsApp link alone does not provide CRM functionality. Business API configuration, provider permissions and message policies must be confirmed.</p></div></section>
      <section className="section section-soft"><div className="wrap solution-layout"><div><p className="eyebrow">Proposed tiers</p><h2>Set the service level around the actual workflow.</h2></div><div className="solution-lines">{tiers.map(([name, price, description], index) => <article className="solution-line" key={name}><span>0{index + 1}</span><div><h3>{name}</h3><p>{description}</p></div><b>{price}</b></article>)}</div></div></section>
      <section className="section"><div className="wrap cta-grid"><div><p className="eyebrow">Check the real requirement</p><h2>Configure the tools and permissions before promising automation.</h2></div><Link className="button" href="/quote">Configure an estimate</Link></div></section>
    </main></LocalizedContent><Footer /></div>
  );
}
