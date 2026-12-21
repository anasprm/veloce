import Header from "../../components/Header";import Footer from "../../components/Footer";
import { createLocalizedMetadata } from "../../lib/locale-metadata.js";
import { LocalizedContent } from "../../components/LocalizedContent";

export async function generateMetadata(){return createLocalizedMetadata("Terms & Conditions");}
export default function Page(){return <LocalizedContent><div><Header/><main><section className="page-hero"><div className="wrap page-hero-grid"><div><p className="eyebrow">Draft</p><h1>Terms and conditions.</h1></div><p className="lead">Commercial project terms must be confirmed in a written scope and proposal.</p></div></section><section className="section"><div className="wrap detail-grid"><div><p className="eyebrow">Project terms</p><h2>Website content is not a binding quotation.</h2></div><div className="detail-copy"><p>Scope, fees, payment milestones, intellectual property, warranties, third-party charges and handover responsibilities must be defined in the relevant written agreement.</p></div></div></section></main><Footer/></div></LocalizedContent>}
