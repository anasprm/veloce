import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { bundles } from "../../lib/pricing";
import Link from "next/link";

import { createLocalizedMetadata } from "../../lib/locale-metadata.js";
import { LocalizedContent } from "../../components/LocalizedContent";

export async function generateMetadata(){return createLocalizedMetadata("Bundles");}

export default function Page() {
  return (
    <div><Header /><LocalizedContent><main>
      <section className="page-hero"><div className="wrap page-hero-grid"><div><p className="eyebrow">Proposed bundles</p><h1>Combined scopes for common business needs.</h1></div><p className="lead">Bundle inclusions must be reconciled against standalone scopes before a proposed price is accepted.</p></div></section>
      <section className="section"><div className="wrap"><div className="section-head"><div><p className="eyebrow">Comparison / All prices proposed</p><h2>Start with a direction, then confirm the detail.</h2></div></div><div className="table-wrap bundle-table"><table><thead><tr><th>Starting point</th><th>Draft scope</th><th>Proposed price</th></tr></thead><tbody>{bundles.map((bundle) => <tr key={bundle.id}><td><b>{bundle.name}</b></td><td><ul>{bundle.inclusions.map((item) => <li key={item}>{item}</li>)}</ul></td><td className="money">AED {bundle.price.toLocaleString("en-US")}</td></tr>)}</tbody></table></div><p className="bundle-disclaimer">No savings or discounts are implied. Final inclusions, exclusions, recurring charges and delivery terms must be confirmed in writing.</p></div></section>
      <section className="section section-dark"><div className="wrap cta-grid"><div><p className="eyebrow eyebrow-light">Bundle review</p><h2>Confirm every included service and exclusion before approval.</h2></div><Link className="button" href="/quote">Configure an estimate</Link></div></section>
    </main></LocalizedContent><Footer /></div>
  );
}
