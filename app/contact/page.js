"use client";
import { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

const whatsappNumber=(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||"").replace(/\D/g,"")||"8089394831";

export default function Contact(){
  const [status,setStatus]=useState("");
  const [whatsAppHref,setWhatsAppHref]=useState("");
  function submit(e){
    e.preventDefault();
    const form=e.currentTarget;
    if(!form.reportValidity()) return;
    const data=new FormData(form);
    const message=[
      "Hello Veloce, I would like to discuss a project.",
      `Name: ${data.get("name")}`,
      `Business: ${data.get("business")||"Not provided"}`,
      `Email: ${data.get("email")}`,
      `Phone / WhatsApp: ${data.get("phone")||"Not provided"}`,
      `Service: ${data.get("service")}`,
      `Budget: ${data.get("budget")}`,
      `Project details: ${data.get("description")}`,
    ].join("\n");
    setWhatsAppHref(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`);
    setStatus("Your message is ready. Open WhatsApp to review it and press Send; this website does not send or store the enquiry.");
  }
  return <div><Header/><main><section className="page-hero"><div className="wrap page-hero-grid"><div><p className="eyebrow">Contact</p><h1>Tell us what you need to improve.</h1></div><p className="lead">Share a little context. We can confirm feasibility and define a practical next step.</p></div></section>
  <section className="section"><div className="wrap contact-grid"><aside className="contact-aside"><p className="eyebrow">Project information</p><h2>Start with the business goal.</h2><p>Name, business, service, timeframe and the current problem are enough for the first discussion.</p><p><b>WhatsApp</b><br/><a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer">{whatsappNumber}</a></p></aside>
  <form className="contact-form" onSubmit={submit} onChange={()=>{setWhatsAppHref("");setStatus("");}}>
  <div className="honeypot" aria-hidden="true"><label>Leave empty</label><input name="company_fax" tabIndex="-1"/></div>
  <div className="field"><label htmlFor="contact-name">Name *</label><input id="contact-name" name="name" autoComplete="name" required maxLength="120"/></div><div className="field"><label htmlFor="contact-business">Business name</label><input id="contact-business" name="business" autoComplete="organization" maxLength="160"/></div>
  <div className="field"><label htmlFor="contact-email">Email address *</label><input id="contact-email" name="email" type="email" autoComplete="email" required/></div><div className="field"><label htmlFor="contact-phone">Phone / WhatsApp</label><input id="contact-phone" name="phone" type="tel" autoComplete="tel"/></div>
  <div className="field"><label htmlFor="contact-service">Service required *</label><select id="contact-service" name="service" required defaultValue=""><option value="" disabled>Select a service</option><option>Website design</option><option>WhatsApp CRM</option><option>AI integration</option><option>Automation</option><option>Custom software</option><option>Digital growth</option></select></div>
  <div className="field"><label htmlFor="contact-budget">Approximate budget</label><select id="contact-budget" name="budget"><option>To be confirmed</option><option>Under AED 2,500</option><option>AED 2,500–5,000</option><option>AED 5,000–10,000</option><option>AED 10,000+</option></select></div>
  <div className="field field-full"><label htmlFor="contact-description">Project description *</label><textarea id="contact-description" name="description" required minLength="20" maxLength="5000"/></div>
  <p className="form-status" role="status" aria-live="polite">{status}</p>
  <button className="button" type="submit">Prepare WhatsApp enquiry</button>
  {whatsAppHref&&<a className="button whatsapp-submit" href={whatsAppHref} target="_blank" rel="noopener noreferrer">Open WhatsApp draft <span aria-hidden="true">↗</span></a>}
  </form></div></section></main><Footer/></div>
}
