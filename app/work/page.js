import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import PortfolioExplorer from "../../components/PortfolioExplorer";
import { LocalizedContent } from "../../components/LocalizedContent";
import { createLocalizedMetadata } from "../../lib/locale-metadata.js";

export async function generateMetadata() {
  return createLocalizedMetadata("Work");
}

export default function WorkPage() {
  return (
    <LocalizedContent>
      <div className="page work-page">
        <Header />
        <main>
          <section className="page-hero work-hero">
            <div className="wrap page-hero-grid">
              <div>
                <p className="eyebrow">Portfolio / Selected work</p>
                <h1>Work with a clear purpose and an honest account.</h1>
              </div>
              <p className="lead">
                One live Veloce implementation and three self-initiated studies. Client work is presented only when the scope and permission are verified.
              </p>
            </div>
          </section>
          <PortfolioExplorer />
          <section className="section work-contact-section">
            <div className="wrap work-contact-panel">
              <div>
                <p className="eyebrow">Your project</p>
                <h2>Bring us a real business problem.</h2>
              </div>
              <div>
                <p>Tell us what needs to change. We’ll define the right scope before work begins.</p>
                <Link className="button button-light" href="/contact">Discuss a project <span aria-hidden="true">↗</span></Link>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </LocalizedContent>
  );
}
