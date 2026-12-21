import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <Link className="brand footer-brand" href="/"><img src="/assets/veloce-original.png" alt="VELOCE Digital Services" /></Link>
          <p>Websites, automation and digital systems for growing businesses.</p>
        </div>
        <div><h3>Services</h3><Link href="/web-design">Web design</Link><Link href="/whatsapp-crm">WhatsApp CRM</Link><Link href="/ai-solutions">AI solutions</Link><Link href="/custom-software">Custom software</Link></div>
        <div><h3>Company</h3><Link href="/about">About</Link><Link href="/work">Work</Link><Link href="/process">Process</Link><Link href="/contact">Contact</Link></div>
        <div><h3>Commercial</h3><Link href="/bundles">Bundles</Link><Link href="/quote">Project estimate</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} VELOCE Digital Services</span><span>Dubai / Working internationally</span></div>
    </footer>
  );
}
