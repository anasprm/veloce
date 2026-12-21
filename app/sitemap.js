export default function sitemap(){
  const routes=["","/web-design","/whatsapp-crm","/ai-solutions","/automation","/custom-software","/digital-growth","/bundles","/industries","/process","/quote","/about","/work","/contact","/privacy","/terms","/ar","/en"];
  return routes.map(route=>({url:`https://replace-with-production-domain.example${route}`,lastModified:new Date()}));
}
