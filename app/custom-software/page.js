import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Link from "next/link";

import { createLocalizedMetadata } from "../../lib/locale-metadata.js";
import { LocalizedContent } from "../../components/LocalizedContent";

export async function generateMetadata(){return createLocalizedMetadata("Custom Software");}

const products = [
  ["PRO and Visa Manager", "AED 2,499 setup", "AED 199 / month proposed"],
  ["Smart Booking and Queue", "AED 1,999 setup", "AED 149 / month proposed"],
  ["SME Billing and Inventory", "AED 2,299 setup", "AED 179 / month proposed"],
  ["Client Document Portal", "AED 2,799 setup", "AED 199 / month proposed"],
];

export default function Page() {
  return (
    <div><Header /><LocalizedContent><main>
      <section className="page-hero"><div className="wrap page-hero-grid"><div><p className="eyebrow">Custom software</p><h1>Software shaped around your operating process.</h1></div><p className="lead">Internal tools, customer portals, dashboards and multi-branch applications designed for the required roles and data structure.</p></div></section>
      <section className="section software-section"><div className="wrap software-layout"><div><p className="eyebrow">Start with the workflow</p><h2>Make the daily work easier to see and manage.</h2><p className="detail-copy">Before choosing a platform, map who uses the tool, what information it holds and where a person needs to make a decision.</p><Link className="text-link" href="/contact">Discuss a software need <span>↗</span></Link></div><ol className="software-requirements"><li><span>01</span><div><h3>People and permissions</h3><p>Who needs access, and what should each role be able to do?</p></div></li><li><span>02</span><div><h3>Records and documents</h3><p>What information needs to be created, found or updated?</p></div></li><li><span>03</span><div><h3>Handoffs and decisions</h3><p>Which steps can be supported by software, and where does a person stay in control?</p></div></li></ol></div></section>
      <section className="section section-soft"><div className="wrap software-products"><div><p className="eyebrow">Proposed product concepts</p><h2>Availability and scope require confirmation.</h2><p className="detail-copy">These are proposed commercial concepts, not claims of currently deployed products. Confirm data handling, access controls, provider costs and delivery scope before offering.</p></div><dl>{products.map(([name, setup, recurring]) => <div className="software-product-row" key={name}><dt>{name}</dt><dd><span>{setup}</span><span>{recurring}</span></dd></div>)}</dl></div></section>
      <section className="section"><div className="wrap cta-grid"><div><p className="eyebrow">Custom development</p><h2>Define the roles, workflows and data before choosing a delivery scope.</h2></div><Link className="button" href="/quote">Configure an estimate</Link></div></section>
    </main></LocalizedContent><Footer /></div>
  );
}
