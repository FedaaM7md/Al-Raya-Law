# Handover

This project is a static website. There is no server, database, admin login or stored credential to transfer.

## What the client receives

- The source repository, including `content/`, `src/`, `scripts/`, `public/` and the documentation.
- The finished `dist/` folder, ready to upload to any static host.
- The content files in `content/site.json`, `content/practice-areas.json` and `content/pages/*.json`.
- The original design system, SVG illustrations, logo and favicon.
- The self-hosted font files and their OFL licence texts.

## Hosting and domain

1. Upload the contents of `dist/` to the chosen static host (Netlify, Cloudflare Pages, an object store with a CDN, or nginx).
2. Keep directory indexes enabled so `/ar/` serves `ar/index.html`.
3. Apply the headers in `dist/_headers` if the host reads that file; otherwise configure the same headers on the server.
4. Point the domain's DNS records to the host and enable HTTPS.
5. Change `baseUrl` in `content/site.json` to the live domain, then run `npm run build` once more.

No environment variables, secrets or database connection strings are required.

## Content changes

- Brand, contacts, navigation and footer: `content/site.json`.
- Practice areas: `content/practice-areas.json`.
- Page copy: `content/pages/*.json`.
- Colours and type: `src/styles/main.css`.
- Images: replace the SVG in `public/visuals/` or add a real JPG/PNG/WebP and update the `src` in the matching content object, keeping the bilingual alt text and intrinsic dimensions.

After a content change, run:

```bash
npm run check
npm run build
```

## Print profile

The print button on `/ar/profile/` or `/en/profile/` opens the browser print dialog. Choose “Save as PDF” to produce the firm profile. The print stylesheet removes the site chrome and lays the document out on A4.

## Ownership and licences

Fedaa Mohamed owns the code, design system and original illustrations until handover under a separate agreement; see `LICENSE` and `COPYRIGHT.md`. The two typefaces are SIL OFL; the build tools are MIT. See `THIRD-PARTY-NOTICES.md`.

## What is not included

The LITE scope does not include a CMS, admin panel, consultation inbox, business-card designer, newsletter, payments or analytics. Those are separate work if requested later.
