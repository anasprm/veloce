"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLocale } from "./LocaleProvider";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { locale, setLocale, t } = useLocale();
  const nextLocale = locale === "ar" ? "en" : "ar";

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label={t("VELOCE home")}>
          <Image
            src="/assets/veloce-wordmark-dark.svg"
            alt={t("VELOCE Digital Services")}
            width={220}
            height={50}
            sizes="(max-width: 680px) 174px, 220px"
            priority
          />
        </Link>
        <button
          className="menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="menu-icon" aria-hidden="true" />
          {t("Menu")}
        </button>
        <nav id="main-nav" className={`main-nav${open ? " is-open" : ""}`} aria-label={t("Main navigation")}>
          <Link href="/work" onClick={closeMenu}>{t("Work")}</Link>
          <Link href="/services" onClick={closeMenu}>{t("Services")}</Link>
          <Link href="/process" onClick={closeMenu}>{t("Process")}</Link>
          <Link href="/about" onClick={closeMenu}>{t("About")}</Link>
          <button
            className="language-switch"
            type="button"
            aria-label={t(`Switch language to ${nextLocale === "ar" ? "Arabic" : "English"}`)}
            onClick={() => {
              setLocale(nextLocale);
              closeMenu();
            }}
          >
            {t(nextLocale === "ar" ? "Arabic" : "English")}
          </button>
          <Link className="nav-cta" href="/contact" onClick={closeMenu}>
            {t("Discuss a project")} <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
