"use client";
import { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function Contact(){
  const [status,setStatus]=useState("");
  const [submitting,setSubmitting]=useState(false);
  function submit(e){
    e.preventDefault();
    const form=e.currentTarget;
    if(!form.reportValidity()) return;
    setSubmitting(true);
    window.setTimeout(()=>setSubmitting(false),400);
    setStatus("This website does not yet have a configured submission provider. Please use WhatsApp or configure FORM_ENDPOINT before launch.");
  }
  return <div><Header/><main><section className="page-hero"><div className="wrap page-hero-grid"><div><p className="eyebrow">Contact</p><h1>Tell us what you need to improve.</h1></div><p className="lead">Share a little context. We can confirm feasibility and define a practical next step.</p></div></section>
  <section className="section"><div className="wrap contact-grid"><aside className="contact-aside"><p className="eyebrow">Project information</p><h2>Start with the business goal.</h2><p>Name, business, service, timeframe and the current problem are enough for the first discussion.</p><p><b>WhatsApp</b><br/><a href="https://wa.me/8089394831" target="_blank" rel="noreferrer">8089394831</a></p></aside>
  <form className="contact-form" onSubmit={submit}>
  <div className="honeypot" aria-hidden="true"><label>Leave empty</label><input name="company_fax" tabIndex="-1"/></div>
  <div className="field"><label>Name *</label><input name="name" required maxLength="120"/></div><div className="field"><label>Business name</label><input name="business" maxLength="160"/></div>
  <div className="field"><label>Email address *</label><input name="email" type="email" required/></div><div className="field"><label>Phone / WhatsApp</label><input name="phone" type="tel"/></div>
  <div className="field"><label>Service required *</label><select name="service" required defaultValue=""><option value="" disabled>Select a service</option><option>Website design</option><option>WhatsApp CRM</option><option>AI integration</option><option>Automation</option><option>Custom software</option><option>Digital growth</option></select></div>
  <div className="field"><label>Approximate budget</label><select name="budget"><option>To be confirmed</option><option>Under AED 2,500</option><option>AED 2,500–5,000</option><option>AED 5,000–10,000</option><option>AED 10,000+</option></select></div>
  <div className="field field-full"><label>Project description *</label><textarea name="description" required minLength="20" maxLength="5000"/></div><p className="form-status" role="status" aria-live="polite">{status}</p><button className="button" type="submit" disabled={submitting}>{submitting?"Checking submission":"Send enquiry"}</button></form></div></section></main><Footer/></div>
}
