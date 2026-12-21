import Header from "../components/Header";
import Footer from "../components/Footer";
import WorkflowDemo from "../components/WorkflowDemo";
import { websitePackages } from "../lib/pricing";
import Link from "next/link";

const services = [
  ["01", "Websites & digital experiences", "Clear, responsive websites that make it easier for the right customers to understand what you do.", "/web-design"],
  ["02", "Business software", "Custom portals, dashboards and internal tools shaped around real operating needs.", "/custom-software"],
  ["03", "AI assistants & document systems", "Useful AI features for customer questions and document-heavy work, with human review where it matters.", "/ai-solutions"],
  ["04", "WhatsApp CRM", "Organise incoming enquiries and follow-up around the communication channels your customers already use.", "/whatsapp-crm"],
  ["05", "Workflow automation", "Connect repetitive business steps and reduce manual handoffs between tools.", "/automation"],
  ["06", "Brand & digital growth", "Brand foundations, search visibility and digital campaigns with clear scope and costs.", "/digital-growth"],
];

const projects = [
  {
    name: "Fieldwork",
    category: "Independent food",
    image: "/assets/fieldwork.svg",
    alt: "Fieldwork concept website: an earthy landscape and editorial grower brand",
    summary: "A grounded identity and shop direction for a small-batch grower.",
    className: "project-featured",
  },
  {
    name: "Stillroom",
    category: "Homeware",
    image: "/assets/stillroom.svg",
    alt: "Stillroom concept website with a warm furniture and homeware scene",
    summary: "A quieter digital home for a considered furniture collection.",
    className: "",
  },
  {
    name: "Common Ground",
    category: "Food & drink",
    image: "/assets/common-ground.svg",
    alt: "Common Ground coffee concept with a segmented lime, cream and ochre mark",
    summary: "A visual identity and digital direction for a neighbourhood coffee idea.",
    className: "",
  },
];

export default function Home() {
  return (
    <div className="page home-page">
      <Header />
      <main>
        <section className="hero hero-editorial">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">VELOCE / DIGITAL SYSTEMS FOR BUSINESS</p>
              <h1>Build better.<br /><em>Work smarter.</em><br />Move faster.</h1>
              <p className="lead">Websites, business software and automation—designed around the way your business actually works.</p>
              <div className="hero-actions">
                <Link className="button" href="/contact">Talk through a project <span>↗</span></Link>
                <Link className="text-link" href="/work">See selected work <span>↗</span></Link>
              </div>
              <div className="hero-proof" aria-label="Veloce capabilities">
                <span>Digital products</span><span>Business systems</span><span>Practical automation</span>
              </div>
            </div>
            <div className="hero-board" aria-label="Illustrative website and business workflow interface">
              <div className="hero-board-label"><span>PRODUCT PREVIEW</span><span>01 / 03</span></div>
              <div className="browser-preview">
                <div className="browser-bar"><i /><i /><i /><span>yourbusiness.ae</span></div>
                <div className="browser-content">
                  <div className="preview-nav"><b>YOUR BUSINESS</b><span>Services&nbsp;&nbsp; About&nbsp;&nbsp; Contact</span></div>
                  <small>WEBSITE / ENQUIRY EXPERIENCE</small>
                  <h3>Make the<br />next step clear.</h3>
                  <p>A considered digital experience, built around your customers.</p>
                  <span className="preview-button">Explore services&nbsp; ↗</span>
                  <div className="preview-footer"><span>Strategy</span><span>Design</span><span>Development</span></div>
                </div>
              </div>
              <div className="crm-preview">
                <div className="crm-preview-head"><b>Enquiry workflow</b><span>DEMO</span></div>
                <div className="crm-preview-body">
                  <div className="crm-avatar">AM</div>
                  <div><b>Website enquiry</b><span>Service request · Just now</span></div>
                  <i>NEW</i>
                </div>
                <div className="crm-preview-progress"><span /><span /><span /><span /></div>
                <small>Captured&nbsp; → &nbsp;Organised&nbsp; → &nbsp;Follow-up</small>
              </div>
              <div className="hero-board-note"><span className="status-dot" /> Built for the way work moves.</div>
            </div>
          </div>
        </section>

        <section className="capability-strip" aria-label="Veloce capabilities">
          <div className="wrap capability-strip-inner">
            <span className="capability-intro">WHAT WE BUILD</span>
            <span>Websites</span><span>Business software</span><span>AI systems</span><span>WhatsApp CRM</span><span>Automation</span>
          </div>
        </section>

        <section className="section services-section">
          <div className="wrap">
            <div className="section-grid services-intro">
              <p className="eyebrow">Capabilities / Designed to work together</p>
              <div><h2>One connected team for your digital work.</h2><p className="intro-copy">Start with the problem—not a predetermined package. We help shape the right mix of design, software and process improvement.</p></div>
            </div>
            <div className="services-editorial">
              <div className="services-feature">
                <div className="services-feature-top"><span>FROM FIRST IMPRESSION TO DAILY OPERATIONS</span><span>01 — 06</span></div>
                <div className="services-feature-visual">
                  <div className="feature-window">
                    <div className="feature-window-bar"><i /><i /><i /><span>business overview</span></div>
                    <div className="feature-window-content">
                      <div><small>ILLUSTRATIVE SCREEN / SAMPLE DATA</small><h3>A clearer view<br />of the work.</h3><p>Bring customer requests, team activity and business processes into focus.</p></div>
                      <div className="feature-stats"><span><small>OPEN REQUESTS / SAMPLE</small><b>—</b><i>Example status</i></span><span><small>THIS WEEK / SAMPLE</small><b>—</b><i>Example activity</i></span></div>
                    </div>
                    <div className="feature-window-footer"><span>OVERVIEW</span><span>REQUESTS</span><span>REPORTS</span><b>+ New request</b></div>
                  </div>
                </div>
                <p>A coherent digital presence is more than a page. It connects the customer journey to the systems behind it.</p>
              </div>
              <div className="services-list">
                {services.map(([number, title, copy, href]) => (
                  <Link className="service-row" href={href} key={number}>
                    <span className="service-number">{number}</span>
                    <span className="service-row-copy"><b>{title}</b><small>{copy}</small></span>
                    <span className="service-arrow" aria-hidden="true">↗</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section work-section">
          <div className="wrap">
            <div className="section-head">
              <div><p className="eyebrow">Selected work / Concept studies</p><h2>Ideas made visible.</h2></div>
              <p className="work-section-intro">These self-initiated studies show our approach to identity and digital experience. Client projects will be added when approved imagery and verified scope are available.</p>
            </div>
            <div className="project-mosaic">
              {projects.map((project, index) => (
                <article className={`project-tile ${project.className}`} key={project.name}>
                  <Link className="project-image-link" href="/work" aria-label={`View ${project.name} concept work`}>
                    <img src={project.image} alt={project.alt} width="1200" height="800" loading="lazy" />
                    <span className="project-index">0{index + 1} / CONCEPT</span>
                  </Link>
                  <div className="project-meta"><div><p className="eyebrow">{project.category}</p><h3>{project.name}</h3></div><p>{project.summary}</p></div>
                </article>
              ))}
            </div>
            <Link className="text-link project-more" href="/work">Explore the project studies <span>↗</span></Link>
          </div>
        </section>

        <WorkflowDemo />

        <section className="section process-section">
          <div className="wrap">
            <div className="section-head"><div><p className="eyebrow">A considered process</p><h2>Clear steps. No black box.</h2></div><p className="process-intro">You know what is happening, what is needed from you and what comes next.</p></div>
            <div className="process-grid">
              {[["01", "Understand", "We learn how the business works and where the friction is."], ["02", "Define", "We agree the deliverables, boundaries, timeline and responsibilities."], ["03", "Design & build", "We work in reviewable stages and keep decisions visible."], ["04", "Test & refine", "We check the agreed experience across devices and workflows."], ["05", "Hand over", "You receive the agreed work, access and support arrangements."]].map(([number, title, copy]) => (
                <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section className="section pricing-section section-dark">
          <div className="wrap">
            <div className="section-head"><div><p className="eyebrow eyebrow-light">Website packages / Starting points</p><h2>Know where the work begins.</h2></div><Link className="text-link" href="/web-design">Compare all packages <span>↗</span></Link></div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Starting point</th><th>Best suited to</th><th>Typical delivery</th><th>From</th></tr></thead>
                <tbody>{websitePackages.slice(0, 3).map((item) => (
                  <tr key={item.id}><td><b>{item.name}</b></td><td>{item.description}</td><td>{item.timeline}</td><td className="money">AED {item.price.toLocaleString("en-US")}</td></tr>
                ))}</tbody>
              </table>
            </div>
            <div className="pricing-footnote"><p>Proposed pricing; final scope and terms are confirmed in writing. Hosting, domain, paid services and out-of-scope work may be additional.</p><Link className="text-link" href="/quote">Build a project estimate <span>↗</span></Link></div>
          </div>
        </section>

        <section className="section final-cta-section">
          <div className="wrap final-cta">
            <div><p className="eyebrow">A useful first conversation</p><h2>Bring us the problem.<br /><em>We’ll help shape the next step.</em></h2></div>
            <div className="final-cta-action"><p>Tell us what is slowing your business down. We’ll discuss the need, then agree whether a proposal makes sense.</p><Link className="button" href="/contact">Start a conversation <span>↗</span></Link></div>
            <span className="cta-mark" aria-hidden="true">V.</span>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
