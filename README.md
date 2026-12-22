# Infinitica

AI engineering and research website built with Next.js, TypeScript and Tailwind CSS. Fonts are bundled locally.

## Local development

Use Node.js 22 and npm.

```sh
npm ci
npm run dev -- --port 3200
```

Open http://127.0.0.1:3200. Run `npm run check` for TypeScript checks and `npm run build` for the production build.

## Editing the site

- Homepage copy lives in `app/page.tsx`. Research, Engineering and About each have their own `page.tsx` under `app/`.
- The page hero and closing call to action are shared from `app/sections.tsx`. Company values are in `app/values.ts`.
- Navigation and the compact logo are in `app/header.tsx`. The original logo is in `public/infinitica.png`.
- `app/art.tsx` generates the SVG illustrations. Layout, colours and motion settings live in `app/globals.css`.

## Partnership enquiries

The /contact page opens a prefilled email draft by default. The visitor sends it in their email application.

For direct delivery, set both server-only environment variables in .env.local or the deployment environment and restart the server.

- RESEND_API_KEY is the private Resend API key.
- PARTNER_FROM_EMAIL is a sender address on a domain verified in Resend.

Enquiries go to hello@infinitica.com with the visitor’s address as Reply-To. The server validates fields, checks a honeypot and limits attempts per server process. Limits reset on restart and are not shared between instances. No database is required.

## Search and sharing

- Page titles, descriptions and the production origin are defined in `app/site.ts`. Adding a path to the page catalogue also adds it to `/sitemap.xml`.
- `app/structured-data.tsx` renders JSON-LD. Keep the registered address consistent with the contact and legal pages.
- The build generates two 1200 × 630 PNGs at `/share/company` and `/share/partner`.
- The existing privacy policy and terms are served locally at `/privacy` and `/terms`. The legacy `/products` route temporarily redirects to `/contact#enquiry`.
- After deployment, verify public URLs and social cards on www.infinitica.com, then submit the sitemap to Google Search Console and Bing Webmaster Tools.
