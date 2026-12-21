import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Link from "next/link";

export const metadata = { title: "Custom Software" };

const products = [
  ["PRO and Visa Manager", "AED 2,499 setup", "AED 199 / month proposed"],
  ["Smart Booking and Queue", "AED 1,999 setup", "AED 149 / month proposed"],
  ["SME Billing and Inventory", "AED 2,299 setup", "AED 179 / month proposed"],
  ["Client Document Portal", "AED 2,799 setup", "AED 199 / month proposed"],
];

export default function Page() {
  return (
    <div><Header /><main>
      <section className="page-hero"><div className="wrap page-hero-grid"><div><p className="eyebrow">Custom software</p><h1>Software shaped around your operating process.</h1></div><p className="lead">Internal tools, customer portals, dashboards and multi-branch applications designed for the required roles and data structure.</p></div></section>
      <section className="section software-section"><div className="wrap software-layout"><div><p className="eyebrow">A working model</p><h2>Make the daily workflow easier to see.</h2><p className="detail-copy">A software project should clarify roles, records and handoffs before implementation begins.</p><Link className="text-link" href="/contact">Discuss a software need <span>↗</span></Link></div><div className="software-preview" aria-label="Illustrative business software interface"><div className="software-preview-bar"><span>WORKSPACE / SAMPLE INTERFACE</span><span>DEMONSTRATION</span></div><div className="software-preview-heading"><small>OPERATIONS / OVERVIEW</small><h3>One place for the work.</h3><p>Example interface structure. No customer data or live product is shown.</p></div><div className="software-preview-row"><span>01</span><b>Customer records</b><small>Roles & access</small></div><div className="software-preview-row"><span>02</span><b>Request tracking</b><small>Statuses & ownership</small></div><div className="software-preview-row"><span>03</span><b>Document workspace</b><small>Files & review</small></div></div></div></section>
      <section className="section section-soft"><div className="wrap software-products"><div><p className="eyebrow">Proposed product concepts</p><h2>Availability and scope require confirmation.</h2><p className="detail-copy">These are proposed commercial concepts, not claims of currently deployed products. Confirm data handling, access controls, provider costs and delivery scope before offering.</p></div><dl>{products.map(([name, setup, recurring]) => <div className="software-product-row" key={name}><dt>{name}</dt><dd><span>{setup}</span><span>{recurring}</span></dd></div>)}</dl></div></section>
      <section className="section"><div className="wrap cta-grid"><div><p className="eyebrow">Custom development</p><h2>Define the roles, workflows and data before choosing a delivery scope.</h2></div><Link className="button" href="/quote">Configure an estimate</Link></div></section>
    </main><Footer /></div>
  );
}
