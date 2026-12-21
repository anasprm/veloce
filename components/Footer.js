"use client";

import Link from "next/link";
import Image from "next/image";
import { useLocale } from "./LocaleProvider";

export default function Footer() {
  const { t } = useLocale();
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-summary">
          <Link className="brand footer-brand" href="/" aria-label={t("VELOCE home")}>
            <Image src="/assets/veloce-wordmark.svg" alt={t("VELOCE Digital Services")} width={220} height={50} sizes="220px" />
          </Link>
          <p>{t("Websites, automation and digital systems for growing businesses.")}</p>
          <Link className="footer-contact-link" href="/contact">{t("Discuss a project")} <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="footer-columns">
          <div><h3>{t("Services")}</h3><Link href="/web-design">{t("Web design")}</Link><Link href="/custom-software">{t("Custom software")}</Link><Link href="/whatsapp-crm">{t("WhatsApp CRM")}</Link><Link href="/automation">{t("Workflow automation")}</Link></div>
          <div><h3>{t("Company")}</h3><Link href="/work">{t("Work")}</Link><Link href="/about">{t("About")}</Link><Link href="/process">{t("Process")}</Link><Link href="/contact">{t("Contact")}</Link></div>
          <div><h3>{t("Explore")}</h3><Link href="/bundles">{t("Bundles")}</Link><Link href="/industries">{t("Industries")}</Link><Link href="/quote">{t("Project estimate")}</Link><Link href="/privacy">{t("Privacy")}</Link><Link href="/terms">{t("Terms")}</Link></div>
        </div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} {t("VELOCE Digital Services")}</span><span>{t("Dubai / Working internationally")}</span></div>
    </footer>
  );
}
