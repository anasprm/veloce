export const websitePackages = [
  { id: "basic", name: "Basic", price: 599, interval: "once", status: "proposed",
    description: "A focused one-page website for a clear, immediate offer.",
    timeline: "1–2 weeks",
    inclusions: ["Up to 6 sections", "WhatsApp, call, email and Maps", "Mobile-responsive layout", "Basic SEO", "1 revision round"] },
  { id: "business", name: "Business", price: 1199, interval: "once", status: "proposed",
    description: "A complete multi-page presence for an established business.",
    timeline: "2–3 weeks",
    inclusions: ["Up to 6 pages", "Dedicated service sections", "Enquiry form and WhatsApp links", "Testimonials", "2 revision rounds", "14-day bug support"] },
  { id: "professional", name: "Professional", price: 1999, interval: "once", status: "proposed",
    description: "A detailed bilingual-ready website for a larger organisation.",
    timeline: "3–4 weeks",
    inclusions: ["Up to 10 pages", "Custom page templates", "English / Arabic RTL structure", "Advanced forms", "Enhanced SEO and analytics", "3 revision rounds", "30-day bug support"] },
  { id: "ecommerce", name: "E-commerce & Portal", price: 2999, interval: "once", status: "proposed",
    description: "An e-commerce or customer portal implementation for a defined scope.",
    timeline: "To be confirmed",
    inclusions: ["Agreed product or account structure", "Core transaction or portal workflow", "Responsive layouts", "Testing and handover"] }
];

export const carePlans = [
  { id:"care", name:"Care", price:99, interval:"month", status:"proposed", description:"Basic availability and security checks with up to 30 minutes of small updates." },
  { id:"care-plus", name:"Care Plus", price:199, interval:"month", status:"proposed", description:"Care coverage with up to 90 minutes of updates and a monthly function review." },
  { id:"managed", name:"Managed", price:349, interval:"month", status:"proposed", description:"Care Plus with up to 3 hours of updates, priority support and monthly review." }
];

export const quoteCategories = [
  { id:"web", label:"Website", items: [
    websitePackages[0], websitePackages[1], websitePackages[2], websitePackages[3],
    { id:"standard-page", name:"Additional standard page", price:150, interval:"once", status:"proposed" },
    { id:"service-page", name:"Dedicated service page", price:250, interval:"once", status:"proposed" },
    { id:"arabic", name:"Arabic translation", price:250, interval:"once", status:"proposed", starting:true },
    { id:"logo", name:"Logo kit", price:400, interval:"once", status:"proposed", starting:true },
    { id:"revision", name:"Additional revision round", price:75, interval:"once", status:"proposed" }
  ]},
  { id:"whatsapp", label:"WhatsApp CRM", items:[
    { id:"wa-starter", name:"WA Starter", price:799, interval:"once", status:"proposed" },
    { id:"wa-team", name:"WA Team CRM", price:1499, interval:"once", status:"proposed" },
    { id:"wa-enterprise", name:"WA PRO Enterprise", price:2499, interval:"once", status:"proposed" }
  ]},
  { id:"ai", label:"AI Services", items:[
    { id:"ai-concierge", name:"AI Web Concierge", price:699, interval:"once", status:"proposed" },
    { id:"ai-receptionist", name:"AI WhatsApp Receptionist", price:1599, interval:"once", status:"proposed" },
    { id:"ai-ocr", name:"AI Document OCR Suite", price:2999, interval:"once", status:"proposed", starting:true }
  ]},
  { id:"automation", label:"Automation", items:[
    { id:"pdf-engine", name:"Quote and PDF proposal engine", price:899, interval:"once", status:"proposed" },
    { id:"renewal", name:"Renewal reminder workflow", price:1299, interval:"once", status:"proposed" },
    { id:"make-n8n", name:"Custom Make.com or n8n workflow", price:750, interval:"once", status:"proposed", starting:true }
  ]},
  { id:"software", label:"Software Products", items:[
    { id:"pro-manager", name:"PRO and Visa Manager", price:2499, interval:"once", recurring:{price:199,interval:"month"}, status:"proposed" },
    { id:"booking", name:"Smart Booking and Queue System", price:1999, interval:"once", recurring:{price:149,interval:"month"}, status:"proposed" },
    { id:"billing", name:"SME Billing and Inventory", price:2299, interval:"once", recurring:{price:179,interval:"month"}, status:"proposed" },
    { id:"portal", name:"Client Document Portal", price:2799, interval:"once", recurring:{price:199,interval:"month"}, status:"proposed" }
  ]},
  { id:"growth", label:"Digital Growth", items:[
    { id:"brand-kit", name:"Logo and basic brand kit", price:400, interval:"once", status:"proposed" },
    { id:"identity", name:"Corporate identity kit", price:899, interval:"once", status:"proposed" },
    { id:"seo-setup", name:"Local SEO setup", price:899, interval:"once", status:"proposed" },
    { id:"seo-month", name:"Local SEO management", price:599, interval:"month", status:"proposed" },
    { id:"social", name:"Social media management", price:1199, interval:"month", status:"proposed" },
    { id:"ads", name:"Advertising setup", price:999, interval:"once", status:"proposed" },
    { id:"ads-month", name:"Advertising management", price:699, interval:"month", status:"proposed" }
  ]},
  { id:"care", label:"Website Care", items:carePlans }
];

export const bundles = [
  { id:"typing", name:"Typing Centre Launchpad", price:1299, status:"proposed", inclusions:["Agreed website scope","Approved lead capture","Basic business setup"] },
  { id:"pro", name:"PRO Firm Automation Suite", price:3299, status:"proposed", inclusions:["Website scope","CRM or enquiry workflow","Approved automation configuration"] },
  { id:"office", name:"Enterprise Digital Office", price:5199, status:"proposed", inclusions:["Defined web application scope","Business process planning","Integration scope"] },
  { id:"transform", name:"Complete Digital Transformation Suite", price:6999, status:"proposed", inclusions:["Combined implementation scope","Defined software and automation phases","Commercial reconciliation required"] }
];

export function calculateEstimate(items) {
  let oneTime=0, recurringMonthly=0, recurringAnnual=0;
  for (const item of items) {
    if (item.interval === "once") oneTime += item.price;
    if (item.interval === "month") recurringMonthly += item.price;
    if (item.interval === "year") recurringAnnual += item.price;
    if (item.recurring?.interval === "month") recurringMonthly += item.recurring.price;
  }
  return { oneTime, recurringMonthly, recurringAnnual };
}
