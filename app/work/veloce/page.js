import Image from "next/image";
import Link from "next/link";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import { LocalizedContent } from "../../../components/LocalizedContent";
import { createLocalizedMetadata } from "../../../lib/locale-metadata.js";
import projects from "../../../assets/projects.json";

export async function generateMetadata() {
  return createLocalizedMetadata("Veloce project");
}

const project = projects.find((item) => item.status === "Live");

export default function VeloceCaseStudy() {
  return (
    <LocalizedContent>
      <div className="page">
        <Header />
        <main>
          <section className="page-hero">
            <div className="wrap page-hero-grid">
              <div>
                <p className="eyebrow">Project / Veloce internal implementation</p>
                <h1>A complete agency site built as a working product.</h1>
              </div>
              <p className="lead">
                The live Veloce website demonstrates responsive design, bilingual structure, service information, commercial packages and an interactive estimate.
              </p>
            </div>
          </section>

          <section className="section">
            <div className="wrap work-live-project">
              <div className="work-live-image">
                <Image src={project.assets[0]} alt={project.summary} width={1024} height={768} sizes="(max-width: 760px) 100vw, 70vw" priority />
                <span className="project-index">01 / LIVE INTERNAL PROJECT</span>
              </div>
              <div className="work-live-copy">
                <p className="eyebrow">Internal / Live implementation</p>
                <h2>Veloce</h2>
                <p>{project.summary}</p>
                <p>{project.exploration}</p>
                <div className="work-facts">
                  <div><span>Status</span><b>Live internal build</b></div>
                  <div><span>Scope</span><b>{project.scope.map((item, index) => <span key={item}>{index ? " · " : ""}{item}</span>)}</b></div>
                  <div><span>Technology</span><b>{project.technologies.map((item, index) => <span key={item}>{index ? " · " : ""}{item}</span>)}</b></div>
                </div>
                <Link className="text-link" href="/">Visit the live website <span aria-hidden="true">↗</span></Link>
              </div>
            </div>
          </section>

          <section className="section section-soft">
            <div className="wrap detail-grid">
              <div>
                <p className="eyebrow">The brief</p>
                <h2>Make the agency understandable in one visit.</h2>
              </div>
              <div className="detail-copy">
                <p>Veloce needed a complete digital presence that could explain the offer, show the quality of the work, compare website packages and turn a visitor’s interest into a practical enquiry.</p>
                <p>The implementation keeps the commercial journey visible: understand the agency, inspect work, choose a service or package, and start an enquiry without filling a long form.</p>
              </div>
            </div>
          </section>

          <section className="section">
            <div className="wrap solution-layout">
              <div>
                <p className="eyebrow">Implementation</p>
                <h2>One system, several useful journeys.</h2>
              </div>
              <div className="solution-lines">
                <article className="solution-line"><span>01</span><div><h3>Responsive agency presentation</h3><p>Shared navigation, editorial page composition and mobile layouts across the complete route set.</p></div></article>
                <article className="solution-line"><span>02</span><div><h3>English and Arabic support</h3><p>Cookie-backed locale persistence, RTL layout and translated content across routes.</p></div></article>
                <article className="solution-line"><span>03</span><div><h3>Commercial tools</h3><p>Proposed package data, an interactive estimate, PDF output and a WhatsApp draft handoff.</p></div></article>
                <article className="solution-line"><span>04</span><div><h3>Honest portfolio presentation</h3><p>Live internal work is separated from clearly labelled self-initiated concept studies.</p></div></article>
              </div>
            </div>
          </section>

          <section className="section section-dark">
            <div className="wrap cta-grid">
              <div>
                <p className="eyebrow eyebrow-light">Next project</p>
                <h2>Need a digital agency website that works as a business tool?</h2>
              </div>
              <Link className="button button-light" href="/contact">Start a project <span aria-hidden="true">↗</span></Link>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </LocalizedContent>
  );
}
