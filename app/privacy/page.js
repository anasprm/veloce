import Header from "../../components/Header";import Footer from "../../components/Footer";
import { createLocalizedMetadata } from "../../lib/locale-metadata.js";
import { LocalizedContent } from "../../components/LocalizedContent";

export async function generateMetadata(){return createLocalizedMetadata("Privacy Policy");}
export default function Page(){return <LocalizedContent><div><Header/><main><section className="page-hero"><div className="wrap page-hero-grid"><div><p className="eyebrow">Draft</p><h1>Privacy policy.</h1></div><p className="lead">This page requires legal review and confirmation of the production provider, retention period and company details.</p></div></section><section className="section"><div className="wrap detail-grid"><div><p className="eyebrow">Data handling</p><h2>Define collection and processing before launch.</h2></div><div className="detail-copy"><p>The contact form currently has no connected provider and does not transmit enquiries. Before launch, confirm the data controller, form processor, retention period, analytics tools and privacy-request contact.</p></div></div></section></main><Footer/></div></LocalizedContent>}
