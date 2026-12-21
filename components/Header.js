"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Header() {
  const [open,setOpen]=useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="VELOCE home">
          <Image
            src="/assets/veloce-original.png"
            alt="VELOCE Digital Services"
            width={768}
            height={768}
            sizes="(max-width: 680px) 150px, 190px"
            quality={75}
            priority
          />
        </Link>
        <button className="menu-button" type="button" aria-expanded={open} aria-controls="main-nav" onClick={()=>setOpen(v=>!v)}>Menu</button>
        <nav id="main-nav" className={`main-nav ${open?"is-open":""}`} aria-label="Main navigation">
          <Link href="/ar" aria-label="Arabic">عربي</Link>
          <Link href="/services" onClick={()=>setOpen(false)}>Services</Link>
          <Link href="/custom-software" onClick={()=>setOpen(false)}>Software</Link>
          <Link href="/bundles" onClick={()=>setOpen(false)}>Bundles</Link>
          <Link href="/industries" onClick={()=>setOpen(false)}>Industries</Link>
          <Link href="/process" onClick={()=>setOpen(false)}>Process</Link>
          <Link className="nav-cta" href="/contact" onClick={()=>setOpen(false)}>Discuss a project <span>↗</span></Link>
        </nav>
      </div>
    </header>
  );
}
