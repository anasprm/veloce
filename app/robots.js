export default function robots(){
  const siteUrl=process.env.SITE_URL?.replace(/\/+$/,"");
  return {
    rules:{userAgent:"*",allow:"/"},
    ...(siteUrl?{sitemap:`${siteUrl}/sitemap.xml`}:{})
  };
}
