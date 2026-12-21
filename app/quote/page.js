"use client";
import { useMemo,useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { quoteCategories,calculateEstimate,websitePackages } from "../../lib/pricing";
import { createEstimatePdf } from "../../lib/estimate-pdf";
import { useLocale } from "../../components/LocaleProvider";

const whatsappNumber=(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||"").replace(/\D/g,"")||"8089394831";

export default function QuotePage(){
  const { t } = useLocale();
  const [selected,setSelected]=useState([]);
  const [resetNotice,setResetNotice]=useState("");
  const [downloadStatus,setDownloadStatus]=useState("");
  const websitePackageIds=new Set(websitePackages.map(item=>item.id));

  const items=useMemo(()=>{
    const found=[];
    for(const category of quoteCategories) for(const item of category.items) if(selected.includes(item.id)) found.push(item);
    return found;
  },[selected]);
  const totals=useMemo(()=>calculateEstimate(items),[items]);

  function toggle(id){
    setResetNotice("");
    setDownloadStatus("");
    setSelected(current=>{
      if(websitePackageIds.has(id)){
        if(current.includes(id)) return current.filter(itemId=>itemId!==id);
        return [...current.filter(itemId=>!websitePackageIds.has(itemId)),id];
      }
      return current.includes(id)?current.filter(itemId=>itemId!==id):[...current,id];
    });
  }
  function reset(){setSelected([]);setResetNotice(t("Configuration reset."));setDownloadStatus("");}

  function downloadEstimate(){
    try {
    setDownloadStatus(t("Preparing the PDF estimate…"));
    const doc=createEstimatePdf(items,totals);
    doc.save(`VEL-Estimate-${Date.now().toString().slice(-8)}.pdf`);
    setDownloadStatus(t("PDF estimate prepared."));
    } catch {
      setDownloadStatus(t("The PDF could not be generated in this browser. Please prepare a WhatsApp enquiry or try again."));
    }
  }

  function openWhatsApp(){
    const summary=items.length?items.map(i=>`${t(i.name)}: AED ${i.price}${i.interval==="month"?`/${t("month")}`:""}`).join("، ") :t("No services selected");
    const message=`${t("Hello Veloce, I would like to discuss a project.")} ${t("Selected:")} ${summary}. ${t("Estimated one-time:")} AED ${totals.oneTime}. ${t("Monthly recurring:")} AED ${totals.recurringMonthly}.`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,"_blank","noopener,noreferrer");
  }

  return <div><Header/><main><section className="page-hero"><div className="wrap page-hero-grid"><div><p className="eyebrow">{t("Project estimate")}</p><h1>{t("Configure an indicative estimate.")}</h1></div><p className="lead">{t("Choose one website package plus any relevant add-ons and services. One-time and recurring costs are shown separately; proposed prices require owner confirmation.")}</p></div></section>
  <section className="section"><div className="wrap quote-layout"><div>{quoteCategories.map(category=><section className="quote-category" key={category.id}><h2>{t(category.label)}</h2><div className="quote-options">{category.items.map(item=>{const isPackage=websitePackageIds.has(item.id);return <label className="quote-option" key={item.id}><input type={isPackage?"radio":"checkbox"} name={isPackage?"website-package":undefined} checked={selected.includes(item.id)} onChange={()=>toggle(item.id)} aria-label={`${t("Select")} ${t(item.name)}${isPackage?` ${t("website package")}`:""}`} /><span><strong>{t(item.name)}</strong><small>{isPackage?t("Website package — choose one"):item.status==="proposed"?t("Proposed price"):""}{item.starting?` / ${t("starting price")}`:""}</small></span><span className="quote-price" dir="ltr">AED {item.price.toLocaleString("en-US")}{item.interval==="month"?`/${t("mo")}`:""}{item.recurring?` + AED ${item.recurring.price}/${t("mo")}`:""}</span></label>})}</div></section>)}</div>
  <aside className="quote-summary" aria-live="polite"><p className="eyebrow">{t("Estimate summary")}</p><h2>{items.length} {t("selected")}</h2><ul>{items.map(item=><li key={item.id}><span>{t(item.name)}</span><b dir="ltr">AED {item.price.toLocaleString("en-US")}</b></li>)}</ul>{items.length===0&&<p style={{fontSize:"12px",color:"var(--slate600)"}}>{t("No items selected.")}</p>}<div className="summary-total"><span>{t("One-time")}</span><strong dir="ltr">AED {totals.oneTime.toLocaleString("en-US")}</strong></div><p style={{display:"flex",justifyContent:"space-between",fontSize:"12px"}}><span>{t("Monthly recurring")}</span><b dir="ltr">AED {totals.recurringMonthly.toLocaleString("en-US")}</b></p><p style={{display:"flex",justifyContent:"space-between",fontSize:"12px"}}><span>{t("Annual recurring")}</span><b dir="ltr">AED {totals.recurringAnnual.toLocaleString("en-US")}</b></p><div className="quote-actions"><button className="button" type="button" onClick={downloadEstimate} disabled={items.length===0}>{t("Download PDF estimate")}</button><button className="button button-outline" type="button" onClick={openWhatsApp}>{t("Prepare WhatsApp enquiry")}</button><button className="button button-outline" type="button" onClick={reset}>{t("Reset")}</button></div>{resetNotice&&<p role="status" style={{fontSize:"11px"}}>{resetNotice}</p>}{downloadStatus&&<p role="status" style={{fontSize:"11px",color:"var(--slate600)"}}>{downloadStatus}</p>}<p className="estimate-disclaimer">{t("Indicative estimate — not a formal quotation. Third-party fees and final scope are excluded until confirmed.")}</p></aside></div></section></main><Footer/></div>
}
