"use client";
import { useMemo,useState } from "react";
import { jsPDF } from "jspdf";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { quoteCategories,calculateEstimate } from "../../lib/pricing";

export default function QuotePage(){
  const [selected,setSelected]=useState([]);
  const [resetNotice,setResetNotice]=useState("");
  const [downloadStatus,setDownloadStatus]=useState("");

  const items=useMemo(()=>{
    const found=[];
    for(const category of quoteCategories) for(const item of category.items) if(selected.includes(item.id)) found.push(item);
    return found;
  },[selected]);
  const totals=useMemo(()=>calculateEstimate(items),[items]);

  function toggle(id){setResetNotice("");setDownloadStatus("");setSelected(v=>v.includes(id)?v.filter(x=>x!==id):[...v,id]);}
  function reset(){setSelected([]);setResetNotice("Configuration reset.");setDownloadStatus("");}

  function downloadEstimate(){
    try {
    setDownloadStatus("Preparing the PDF estimate…");
    const doc=new jsPDF({unit:"pt",format:"a4"});
    doc.setFillColor(8,15,36);doc.rect(0,0,595,70,"F");
    doc.setTextColor(255,255,255);doc.setFont("helvetica","bold");doc.setFontSize(16);doc.text("VELOCE DIGITAL SERVICES",44,43);
    doc.setTextColor(15,23,42);doc.setFontSize(22);doc.text("Indicative Project Estimate",44,110);
    doc.setFontSize(9);doc.setFont("helvetica","normal");doc.text(`Reference: VEL-${Date.now().toString().slice(-8)}  |  ${new Date().toLocaleDateFormat ? "" : new Date().toISOString().slice(0,10)}`,44,130);
    let y=160;doc.setFont("helvetica","bold");doc.text("Selected services",44,y);y+=18;doc.setFont("helvetica","normal");
    if(items.length===0){doc.text("No items selected.",44,y);y+=18}else for(const item of items){doc.text(item.name,44,y);doc.text(`AED ${item.price}${item.interval==="month"?" / month":""}`,470,y,{align:"right"});y+=16;if(item.recurring) {doc.text(`${item.name} recurring`,44,y);doc.text(`AED ${item.recurring.price} / month`,470,y,{align:"right"});y+=16}}
    y+=18;doc.setFont("helvetica","bold");doc.text("Estimated totals",44,y);y+=18;doc.setFont("helvetica","normal");
    doc.text(`One-time implementation: AED ${totals.oneTime.toLocaleString("en-US")}`,44,y);y+=16;doc.text(`Monthly recurring: AED ${totals.recurringMonthly.toLocaleString("en-US")}`,44,y);y+=16;doc.text(`Annual recurring: AED ${totals.recurringAnnual.toLocaleString("en-US")}`,44,y);
    y+=32;doc.setFillColor(244,247,252);doc.rect(44,y-12,507,82,"F");doc.setFont("helvetica","bold");doc.text("Indicative estimate — not a formal quotation.",44,y+8);doc.setFont("helvetica","normal");doc.setFontSize(8);doc.text("Proposed commercial information. Scope, VAT, third-party fees and final terms require confirmation.",44,y+26);
    doc.save(`VEL-Estimate-${Date.now().toString().slice(-8)}.pdf`);
    setDownloadStatus("PDF estimate prepared.");
    } catch (error) {
      setDownloadStatus("The PDF could not be generated in this browser. Please prepare a WhatsApp enquiry or try again.");
    }
  }

  function openWhatsApp(){
    const summary=items.length?items.map(i=>`${i.name}: AED ${i.price}${i.interval==="month"?"/month":""}`).join(", ") :"No services selected";
    const message=`Hello Veloce, I would like to discuss a project. Selected: ${summary}. Estimated one-time: AED ${totals.oneTime}. Monthly recurring: AED ${totals.recurringMonthly}.`;
    window.open(`https://wa.me/8089394831?text=${encodeURIComponent(message)}`,"_blank","noopener,noreferrer");
  }

  return <div><Header/><main><section className="page-hero"><div className="wrap page-hero-grid"><div><p className="eyebrow">Project estimate</p><h1>Configure an indicative estimate.</h1></div><p className="lead">Select the relevant services and review one-time and recurring costs separately. Proposed prices require owner confirmation.</p></div></section>
  <section className="section"><div className="wrap quote-layout"><div>{quoteCategories.map(category=><section className="quote-category" key={category.id}><h2>{category.label}</h2><div className="quote-options">{category.items.map(item=><label className="quote-option" key={item.id}><input type="checkbox" checked={selected.includes(item.id)} onChange={()=>toggle(item.id)} aria-label={`Select ${item.name}`} /><span><strong>{item.name}</strong><small>{item.status==="proposed"?"Proposed price":""}{item.starting?" / starting price":""}</small></span><span className="quote-price">AED {item.price.toLocaleString("en-US")}{item.interval==="month"?"/mo":""}{item.recurring?` + AED ${item.recurring.price}/mo`:""}</span></label>)}</div></section>)}</div>
  <aside className="quote-summary" aria-live="polite"><p className="eyebrow">Estimate summary</p><h2>{items.length} selected</h2><ul>{items.map(item=><li key={item.id}><span>{item.name}</span><b>AED {item.price.toLocaleString("en-US")}</b></li>)}</ul>{items.length===0&&<p style={{fontSize:"12px",color:"var(--slate600)"}}>No items selected.</p>}<div className="summary-total"><span>One-time</span><strong>AED {totals.oneTime.toLocaleString("en-US")}</strong></div><p style={{display:"flex",justifyContent:"space-between",fontSize:"12px"}}><span>Monthly recurring</span><b>AED {totals.recurringMonthly.toLocaleString("en-US")}</b></p><p style={{display:"flex",justify:"space-between",fontSize:"12px"}}><span>Annual recurring</span><b>AED {totals.recurringAnnual.toLocaleString("en-US")}</b></p><div className="quote-actions"><button className="button" type="button" onClick={downloadEstimate} disabled={items.length===0}>Download PDF estimate</button><button className="button button-outline" type="button" onClick={openWhatsApp}>Prepare WhatsApp enquiry</button><button className="button button-outline" type="button" onClick={reset}>Reset</button></div>{resetNotice&&<p role="status" style={{fontSize:"11px"}}>{resetNotice}</p>}{downloadStatus&&<p role="status" style={{fontSize:"11px",color:"var(--slate600)"}}>{downloadStatus}</p>}<p className="estimate-disclaimer">Indicative estimate — not a formal quotation. Third-party fees and final scope are excluded until confirmed.</p></aside></div></section></main><Footer/></div>
}
