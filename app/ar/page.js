"use client";
import { useEffect } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Link from "next/link";

export default function ArabicPage(){
  useEffect(()=>{
    document.documentElement.lang="ar";
    document.documentElement.dir="rtl";
  },[]);
  return (
    <div>
      <Header />
      <main>
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <p className="eyebrow">الحلول الرقمية والبرمجيات والأتمتة</p>
              <h1>حلول رقمية مبنية حول أعمالك.</h1>
              <p className="lead">نصمم مواقع احترافية ونطور برمجيات مخصصة ونربط الأنظمة لتناسب طريقة عمل عملك.</p>
              <Link className="button" href="/contact">ناقش مشروعك</Link>
            </div>
            <div className="hero-board">
              <div className="browser-preview"><div className="browser-bar"><i/><i/><i/></div><div className="browser-content"><small>موقع أعمال</small><h3>خدمات واضحة.<br/>استفسارات بسيطة.</h3></div></div>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="wrap section-grid">
            <div><p className="eyebrow">الخدمات</p></div>
            <div><h2>خدمات مرتبطة بهدف واضح.</h2><div className="card-grid">
              <article className="card"><h3>تصميم وتطوير المواقع</h3><p>مواقع أعمال وصفحات هبوط وتجربة متجاوبة.</p></article>
              <article className="card"><h3>واتساب وإدارة العملاء</h3><p>إدارة الاستفسارات والمتابعة ضمن CRM منظم.</p></article>
              <article className="card"><h3>البرمجيات المخصصة</h3><p>لوحات وإدارة وبوابات عمل مبنية حسب المتطلبات.</p></article>
            </div></div>
          </div>
        </section>
        <section className="section section-dark">
          <div className="wrap cta-grid"><div><p className="eyebrow eyebrow-light">ابدأ مشروعك</p><h2>اخبرنا بما تحتاج إلى تحسينه.</h2></div><Link className="button" href="/contact" style={{background:"white",color:"var(--slate900)"}}>ناقش مشروعك</Link></div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
