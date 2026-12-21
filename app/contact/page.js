"use client";
import { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { useLocale } from "../../components/LocaleProvider";

const whatsappNumber=(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||"").replace(/\D/g,"")||"8089394831";

export default function Contact(){
  const [status,setStatus]=useState("");
  const [whatsAppHref,setWhatsAppHref]=useState("");
  const { t } = useLocale();
  function submit(e){
    e.preventDefault();
    const form=e.currentTarget;
    if(!form.checkValidity()){
      setStatus(t("Please complete the required fields with a valid email and project description."));
      form.querySelector(":invalid")?.focus();
      return;
    }
    const data=new FormData(form);
    const message=[
      t("Hello Veloce, I would like to discuss a project."),
      `${t("Name:")} ${data.get("name")}`,
      `${t("Business:")} ${data.get("business")||t("Not provided")}`,
      `${t("Email:")} ${data.get("email")}`,
      `${t("Phone / WhatsApp:")} ${data.get("phone")||t("Not provided")}`,
      `${t("Service:")} ${t(data.get("service"))}`,
      `${t("Budget:")} ${t(data.get("budget"))}`,
      `${t("Project details:")} ${data.get("description")}`,
    ].join("\n");
    setWhatsAppHref(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`);
    setStatus(t("Your message is ready. Open WhatsApp to review it and press Send; this website does not send or store the enquiry."));
  }
  return <div><Header/><main><section className="page-hero"><div className="wrap page-hero-grid"><div><p className="eyebrow">{t("Contact")}</p><h1>{t("Tell us what you need to improve.")}</h1></div><p className="lead">{t("Share a little context. We can confirm feasibility and define a practical next step.")}</p></div></section>
  <section className="section"><div className="wrap contact-grid"><aside className="contact-aside"><p className="eyebrow">{t("Project information")}</p><h2>{t("Start with the business goal.")}</h2><p>{t("Name, business, service, timeframe and the current problem are enough for the first discussion.")}</p><p><b>{t("WhatsApp")}</b><br/><a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer">{whatsappNumber}</a></p></aside>
  <form className="contact-form" noValidate onSubmit={submit} onChange={()=>{setWhatsAppHref("");setStatus("");}}>
  <div className="honeypot" aria-hidden="true"><label>{t("Leave empty")}</label><input name="company_fax" tabIndex="-1"/></div>
  <div className="field"><label htmlFor="contact-name">{t("Name *")}</label><input id="contact-name" name="name" autoComplete="name" required maxLength="120"/></div><div className="field"><label htmlFor="contact-business">{t("Business name")}</label><input id="contact-business" name="business" autoComplete="organization" maxLength="160"/></div>
  <div className="field"><label htmlFor="contact-email">{t("Email address *")}</label><input id="contact-email" name="email" type="email" autoComplete="email" required/></div><div className="field"><label htmlFor="contact-phone">{t("Phone / WhatsApp")}</label><input id="contact-phone" name="phone" type="tel" autoComplete="tel"/></div>
  <div className="field"><label htmlFor="contact-service">{t("Service required *")}</label><select id="contact-service" name="service" required defaultValue=""><option value="" disabled>{t("Select a service")}</option>{["Website design","WhatsApp CRM","AI integration","Automation","Custom software","Digital growth"].map(service=><option key={service} value={service}>{t(service)}</option>)}</select></div>
  <div className="field"><label htmlFor="contact-budget">{t("Approximate budget")}</label><select id="contact-budget" name="budget">{["To be confirmed","Under AED 2,500","AED 2,500–5,000","AED 5,000–10,000","AED 10,000+"].map(budget=><option key={budget} value={budget}>{t(budget)}</option>)}</select></div>
  <div className="field field-full"><label htmlFor="contact-description">{t("Project description *")}</label><textarea id="contact-description" name="description" required minLength="20" maxLength="5000"/></div>
  <p className="form-status" role="status" aria-live="polite">{status}</p>
  <button className="button" type="submit">{t("Prepare WhatsApp enquiry")}</button>
  {whatsAppHref&&<a className="button whatsapp-submit" href={whatsAppHref} target="_blank" rel="noopener noreferrer">{t("Open WhatsApp draft")} <span aria-hidden="true">↗</span></a>}
  </form></div></section></main><Footer/></div>
}
