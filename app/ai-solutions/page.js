import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Link from "next/link";

export const metadata={title:"AI Solutions"};

export default function Page(){
  return <div><Header/><main>
    <section className="page-hero"><div className="wrap page-hero-grid"><div><p className="eyebrow">AI solutions</p><h1>AI assistance for clearly defined business questions.</h1></div><p className="lead">Knowledge assistants, document workflows and internal tools with visible limitations and human review where appropriate.</p></div></section>
    <section className="section"><div className="wrap detail-grid"><div><p className="eyebrow">Practical uses</p><h2>Start with a bounded process.</h2></div><div className="detail-copy"><p>Possible scope includes approved website knowledge, internal document search, structured customer support assistance and document-processing workflows.</p><p>AI results must not be presented as authoritative for immigration, legal or identity verification decisions. Sensitive information requires suitable access controls and escalation to a human.</p></div></div></section>
    <section className="section section-soft"><div className="wrap"><p className="eyebrow">Proposed packages</p><div className="card-grid"><article className="card"><span>01</span><h3>AI Web Concierge</h3><p className="money">AED 699</p><p>Demonstration or implementation scope based on approved content.</p></article><article className="card"><span>02</span><h3>AI WhatsApp Receptionist</h3><p className="money">AED 1,599</p><p>Reception workflow with provider and permission dependencies.</p></article><article className="card"><span>03</span><h3>AI Document OCR Suite</h3><p className="money">From AED 2,999</p><p>Document workflow scoped around required fields and review.</p></article></div></div></section>
    <section className="section"><div className="wrap cta-grid"><div><p className="eyebrow">Discuss an AI project</p><h2>Define the data, controls and review process first.</h2></div><Link className="button" href="/quote">Configure an estimate</Link></div></section>
  </main><Footer/></div>
}
