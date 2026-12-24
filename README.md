# Infinitica

Website of Infinitica, an independent AI engineering and research company based in India. We work to make AI dependable when information is scarce or instructions are unclear.

This repository holds the source of our website, [infinitica.com](https://www.infinitica.com).

## What we do

**Research.** We study how machines learn, reason and respond. Our interests are machine learning, generative AI, autonomous agents, multimodal intelligence, reasoning and planning, and AI safety and evaluation. [Read about our research](https://www.infinitica.com/research).

**Engineering.** We connect models to data and tools, then test how the whole system behaves when a detail is missing, instructions conflict or a step fails. [See how we engineer](https://www.infinitica.com/engineering).

Our long-term aim is to build sovereign AI: intelligence researched, built and owned in India, and useful to people everywhere. [Read our story](https://www.infinitica.com/about).

## Work with us

We welcome research proposals from universities and independent researchers, and technology or strategic partnerships with companies. [Send an enquiry](https://www.infinitica.com/contact) or write to [hello@infinitica.com](mailto:hello@infinitica.com).

## About the website

The site is built with Next.js, TypeScript and Tailwind CSS. Fonts are bundled locally.

### Local development

Use Node.js 22 and npm.

```sh
npm ci
npm run dev -- --port 3200
```

Open http://127.0.0.1:3200. Run `npm run check` for TypeScript checks and `npm run build` for the production build.

### Editing the site

- Homepage copy lives in `app/page.tsx`. Research, Engineering and About each have their own `page.tsx` under `app/`.
- The page hero and closing call to action are shared from `app/sections.tsx`. Company values are in `app/values.ts`.
- Navigation and the compact logo are in `app/header.tsx`. The original logo is in `public/infinitica.png`.
- `app/art.tsx` generates the SVG illustrations. Layout, colours and motion settings live in `app/globals.css`.

### Partnership enquiries

The /contact page opens a prefilled email draft by default. The visitor sends it in their email application.

For direct delivery, set both server-only environment variables in .env.local or the deployment environment and restart the server.

- RESEND_API_KEY is the private Resend API key.
- PARTNER_FROM_EMAIL is a sender address on a domain verified in Resend.

Enquiries go to the address in `app/contact/interests.ts`, with the visitor’s address as Reply-To. The email template is in `app/contact/email.ts`. The server validates fields, checks a honeypot and limits attempts per server process. Limits reset on restart and are not shared between instances. No database is required.

### Search and sharing

- Page titles, descriptions and the production origin are defined in `app/site.ts`. Adding a path to the page catalogue also adds it to `/sitemap.xml`.
- `app/structured-data.tsx` renders JSON-LD. Keep the registered address consistent with the contact and legal pages.
- The build generates 1200 × 630 share images under `/share/` for the homepage, Research, Engineering, About and the partnership page.
- The existing privacy policy and terms are served locally at `/privacy` and `/terms`. The legacy `/products` route temporarily redirects to `/contact#enquiry`.
- After deployment, verify public URLs and social cards on www.infinitica.com, then submit the sitemap to Google Search Console and Bing Webmaster Tools.

---

© Infinitica Technology Solutions Private Limited
