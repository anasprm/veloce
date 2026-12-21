import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Link from "next/link";

import { createLocalizedMetadata } from "../../lib/locale-metadata.js";
import { LocalizedContent } from "../../components/LocalizedContent";

export async function generateMetadata(){return createLocalizedMetadata("Digital Growth");}

const offers = [
  ["01", "Brand identity", "Basic logo kit or corporate identity kit.", "AED 400–899"],
  ["02", "Local SEO", "Search setup or ongoing management; no ranking guarantee.", "AED 899 setup / AED 599 monthly"],
  ["03", "Advertising", "Campaign setup or management; media spend is separate.", "AED 999 setup / AED 699 monthly"],
  ["04", "Social media management", "Content scope, platforms and publishing cadence agreed in advance.", "AED 1,199 monthly"],
];

export default function Page() {
  return (
    <div><Header /><LocalizedContent><main>
      <section className="page-hero"><div className="wrap page-hero-grid"><div><p className="eyebrow">Digital growth</p><h1>Brand and search services with transparent charges.</h1></div><p className="lead">Logo and identity, local SEO, social media management and advertising setup or management for clearly agreed scopes.</p></div></section>
      <section className="section growth-section"><div className="wrap"><div className="section-head"><div><p className="eyebrow">Proposed services</p><h2>Scope the work. Separate media spend.</h2></div><p className="process-intro">All amounts are proposed. Third-party spend and licenses are additional unless explicitly itemised.</p></div><div className="growth-offers">{offers.map(([number, name, description, price]) => <article key={number}><span>{number}</span><h3>{name}</h3><p>{description}</p><b>{price}</b></article>)}</div></div></section>
      <section className="section section-dark"><div className="wrap cta-grid"><div><p className="eyebrow eyebrow-light">Digital growth project</p><h2>Set the scope and media budget separately.</h2></div><Link className="button" href="/quote">Configure an estimate</Link></div></section>
    </main></LocalizedContent><Footer /></div>
  );
}
