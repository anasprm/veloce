export default function sitemap(){
  const siteUrl=process.env.SITE_URL?.replace(/\/+$/,"");
  if(!siteUrl) return [];
  const routes=["","/services","/web-design","/whatsapp-crm","/ai-solutions","/automation","/custom-software","/digital-growth","/bundles","/industries","/process","/quote","/about","/work","/contact","/privacy","/terms","/ar","/en"];
  return routes.map(route=>({url:`${siteUrl}${route}`,lastModified:new Date()}));
}
