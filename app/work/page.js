import Header from "../../components/Header";
import Footer from "../../components/Footer";

export const metadata = { title: "Work" };

const studies = [
  {
    name: "Veloce",
    category: "Internal / Live implementation",
    image: "/assets/veloce-homepage.png",
    alt: "Veloce website homepage showing the implemented editorial and product interface",
    description: "A live multi-page studio website built around real services, pricing and project enquiries.",
    scope: "Next.js · Responsive design · Estimate builder · Content system",
    status: "LIVE",
  },
  {
    name: "Fieldwork",
    category: "Independent food",
    image: "/assets/fieldwork.svg",
    alt: "Fieldwork concept website with layered fields and an earthy grower identity",
    description: "A grounded identity and shop direction for a small-batch grower.",
    scope: "Art direction · Website concept · E-commerce direction",
    status: "CONCEPT",
  },
  {
    name: "Stillroom",
    category: "Homeware",
    image: "/assets/stillroom.svg",
    alt: "Stillroom homeware concept showing a warm editorial furniture composition",
    description: "A quieter digital home for a considered furniture collection.",
    scope: "Art direction · Website concept · Product browsing",
    status: "CONCEPT",
  },
  {
    name: "Common Ground",
    category: "Food & drink",
    image: "/assets/common-ground.svg",
    alt: "Common Ground coffee concept with a segmented circular brand mark",
    description: "A visual identity and digital direction for a neighbourhood coffee idea.",
    scope: "Art direction · Website concept · Brand exploration",
    status: "CONCEPT",
  },
];

export default function Page() {
  return (
    <div className="page home-page">
      <Header />
      <main>
        <section className="page-hero">
          <div className="wrap page-hero-grid">
            <div><p className="eyebrow">Portfolio / Implemented work</p><h1>Work presented with clear context.</h1></div>
            <p className="lead">The Veloce implementation is an internal live project. Other studies are self-initiated concepts and are never represented as client commissions.</p>
          </div>
        </section>
        <section className="section work-section">
          <div className="wrap">
            <div className="project-mosaic work-page-mosaic">
              {studies.map((study, index) => (
                <article className={`project-tile${index === 0 ? " project-featured" : ""}`} key={study.name}>
                  <div className="project-image-link">
                    <img src={study.image} alt={study.alt} width="1200" height="800" loading="lazy" />
                    <span className="project-index">0{index + 1} / {study.status}</span>
                  </div>
                  <div className="project-meta"><div><p className="eyebrow">{study.category}</p><h2>{study.name}</h2></div><p>{study.description}</p></div>
                  <p className="study-scope">{study.scope}</p>
                </article>
              ))}
            </div>
            <p className="portfolio-note">Client case studies and project outcomes will be added when the work, scope and permission to publish are verified.</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
