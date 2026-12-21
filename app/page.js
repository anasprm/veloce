import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { LocalizedContent } from "../components/LocalizedContent";
import projects from "../assets/projects.json";
import { websitePackages } from "../lib/pricing";

const services = [
  ["01", "Websites & digital experiences", "Clear, responsive websites built around the customer journey.", "/web-design"],
  ["02", "Custom software", "Portals and internal tools shaped around real operating workflows.", "/custom-software"],
  ["03", "WhatsApp CRM", "Structured enquiry capture and follow-up for a real team.", "/whatsapp-crm"],
  ["04", "Workflow automation", "Connected steps across approved tools and systems.", "/automation"],
];

const processSteps = [
  ["01", "Discover", "Understand the business, audience and current friction."],
  ["02", "Define", "Confirm scope, responsibilities, price and timeline."],
  ["03", "Build", "Implement in reviewable stages with visible decisions."],
  ["04", "Handover", "Test, explain and transfer the agreed work."],
];

const liveProject = projects.find((project) => project.status === "Live");
const conceptProjects = projects.filter((project) => project.status !== "Live");

export default function Home() {
  return (
    <LocalizedContent>
      <div className="page home-page">
        <Header />
        <main>
          <section className="hero hero-editorial">
            <div className="wrap hero-grid">
              <div className="hero-copy">
                <p className="eyebrow">Veloce / Digital agency / Dubai</p>
                <h1>Digital systems,<em>made clear.</em></h1>
                <p className="lead">
                  Veloce designs and builds websites, software and practical automations for businesses that need the next step to be obvious.
                </p>
                <div className="hero-actions">
                  <Link className="button" href="/contact">Start a project <span aria-hidden="true">↗</span></Link>
                  <Link className="text-link" href="/work">Explore the work <span aria-hidden="true">↗</span></Link>
                </div>
                <p className="hero-proof-line"><span className="status-dot" aria-hidden="true" />Clear scope · Responsive delivery · Honest handover</p>
              </div>
              <div className="hero-proof">
                <div className="hero-proof-stage">
                  <Image src={liveProject.assets[0]} alt={liveProject.summary} width={1024} height={768} sizes="(max-width: 760px) 100vw, 48vw" priority />
                  <span className="hero-proof-label">LIVE INTERNAL BUILD / 01</span>
                </div>
                <div className="hero-proof-caption">
                  <span>Veloce / Agency website</span>
                  <Link href="/work/veloce">View project details <span aria-hidden="true">↗</span></Link>
                </div>
              </div>
            </div>
          </section>

          <section className="capability-strip" aria-label="Veloce capabilities">
            <div className="wrap capability-strip-inner">
              <span className="capability-intro">WHAT WE BUILD</span>
              <span>Websites</span><span>Software</span><span>CRM</span><span>Automation</span>
              <Link href="/services">All services <span aria-hidden="true">↗</span></Link>
            </div>
          </section>

          <section className="section home-work-section">
            <div className="wrap">
              <div className="section-head home-work-heading">
                <div>
                  <p className="eyebrow">Selected work / Proof over promises</p>
                  <h2>See the work before you read the pitch.</h2>
                </div>
                <p className="section-intro">A live internal implementation and three clearly labelled concept studies. No client outcomes or testimonials are invented.</p>
              </div>

              <article className="home-featured-project">
                <Link className="home-featured-image" href="/work/veloce">
                  <Image src={liveProject.assets[0]} alt={liveProject.summary} width={1024} height={768} sizes="(max-width: 760px) 100vw, 72vw" />
                  <span className="project-index">01 / LIVE INTERNAL PROJECT</span>
                </Link>
                <div className="home-featured-copy">
                  <p className="eyebrow">{liveProject.category}</p>
                  <h3>{liveProject.title}</h3>
                  <p>{liveProject.summary}</p>
                  <ul className="scope-list">{liveProject.scope.map((item) => <li key={item}>{item}</li>)}</ul>
                  <Link className="text-link" href="/work/veloce">Open project <span aria-hidden="true">↗</span></Link>
                </div>
              </article>

              <div className="concept-grid">
                {conceptProjects.map((project, index) => (
                  <article className="concept-card" key={project.title}>
                    <Link className="concept-image" href="/work">
                      <Image src={project.assets[0]} alt={project.summary} width={1200} height={800} sizes="(max-width: 680px) 100vw, 33vw" loading="lazy" />
                      <span className="project-index">0{index + 2} / <span>CONCEPT STUDY</span></span>
                    </Link>
                    <div className="concept-card-meta">
                      <div><p className="eyebrow">{project.category}</p><h3>{project.title}</h3></div>
                      <p>{project.summary}</p>
                    </div>
                  </article>
                ))}
              </div>
              <Link className="text-link all-work-link" href="/work">Browse the full portfolio <span aria-hidden="true">↗</span></Link>
            </div>
          </section>

          <section className="section home-services-section">
            <div className="wrap home-services-layout">
              <div className="home-services-intro">
                <p className="eyebrow">Services / Built around the need</p>
                <h2>Start with the problem, not a predefined package.</h2>
                <p>Veloce connects customer-facing design with the operational systems behind it. Use the service that solves today’s problem; add complexity only when it earns its place.</p>
                <Link className="text-link" href="/services">Explore services <span aria-hidden="true">↗</span></Link>
              </div>
              <div className="home-service-list">
                {services.map(([number, title, copy, href]) => (
                  <Link className="home-service-row" href={href} key={number}>
                    <span>{number}</span><span><b>{title}</b><small>{copy}</small></span><i aria-hidden="true">↗</i>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          <section className="section home-process-section">
            <div className="wrap">
              <div className="section-head">
                <div><p className="eyebrow">Process / No black box</p><h2>A clear route from brief to handover.</h2></div>
                <Link className="text-link" href="/process">See the process <span aria-hidden="true">↗</span></Link>
              </div>
              <ol className="home-process-list">
                {processSteps.map(([number, title, description]) => (
                  <li key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></li>
                ))}
              </ol>
            </div>
          </section>

          <section className="section home-pricing-section">
            <div className="wrap">
              <div className="section-head">
                <div><p className="eyebrow">Website packages / Proposed starting prices</p><h2>Know the starting point.</h2></div>
                <Link className="text-link" href="/web-design" style={{color:"white"}}>Compare packages <span aria-hidden="true">↗</span></Link>
              </div>
              <div className="home-package-list">
                {websitePackages.slice(0, 3).map((item, index) => (
                  <article className="home-package-row" key={item.id}>
                    <span>0{index + 1}</span><div><h3>{item.name}</h3><p>{item.description}</p></div><small>{item.timeline}</small><strong dir="ltr">AED {item.price.toLocaleString("en-US")}</strong>
                  </article>
                ))}
              </div>
              <p className="pricing-footnote">Proposed starting prices. Final scope, inclusions, VAT and terms are confirmed in writing; hosting and third-party fees may be additional.</p>
            </div>
          </section>

          <section className="section home-contact-section">
            <div className="wrap home-contact-panel">
              <div><p className="eyebrow">A useful first conversation</p><h2>Tell us what needs to work better.</h2></div>
              <div className="home-contact-action">
                <p>Share the business, the audience and the current friction. We’ll use that to define a practical next step.</p>
                <Link className="button button-light" href="/contact">Start a project enquiry <span aria-hidden="true">↗</span></Link>
              </div>
              <span className="home-contact-mark" aria-hidden="true">V.</span>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </LocalizedContent>
  );
}
