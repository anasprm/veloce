# VELOCE Digital Solutions Website

Next.js App Router implementation for the VELOCE digital services platform.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production

```bash
npm test
npm run build
npm start
```

## Implemented

- Corporate homepage.
- Interactive, illustrative enquiry-workflow demo with no live third-party connection.
- Portfolio concepts are explicitly identified as self-initiated studies.
- Web design, WhatsApp CRM, AI, automation, custom software and digital growth pages.
- Bundles, industries, process, work and contact routes.
- Centralized proposed pricing configuration.
- Interactive quote builder with one-time, monthly and annual totals.
- PDF estimate generation with jsPDF.
- WhatsApp estimate handoff.
- Arabic entry route with RTL document attributes.
- Sitemap and robots output, using `SITE_URL` when configured.
- Draft privacy and terms pages.

## Configuration required

- Set `SITE_URL` to the verified production domain before launch.
- Confirm or replace the proposed pricing and bundle inclusions.
- Configure `NEXT_PUBLIC_WHATSAPP_NUMBER` only after verifying the WhatsApp destination.
- The contact form prepares a WhatsApp draft; the visitor must review and send it. The site does not store enquiries.
- Until `SITE_URL` is set, the sitemap is empty rather than publishing an incorrect placeholder URL.
- Supply approved, verified client portfolio work and screenshots before presenting client case studies.
- Review privacy and terms with appropriate legal advice.

## Not configured

- Live email or CRM provider.
- Live WhatsApp Business API.
- Live AI provider.
- Database or authentication.
- Public deployment.
