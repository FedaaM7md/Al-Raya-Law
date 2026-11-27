# Install

## Requirements

- Node.js 24 (Node 22.12+ also works) and npm 11
- Git (optional, for local history)
- A modern browser for the print/save-as-PDF feature

No PHP, database, Composer, Docker or global npm package is required.

## Local development

```bash
npm install
npm run dev
```

The dev server prints a local address. Open `/ar/` or `/en/`. The four page pairs are:

- `/ar/` and `/en/`
- `/ar/practice-areas/` and `/en/practice-areas/`
- `/ar/profile/` and `/en/profile/`
- `/ar/contact/` and `/en/contact/`

## Production build

```bash
npm run check
npm run build
```

`npm run build` writes the deployable site to `dist/`. Upload the contents of that folder to any static host and keep directory indexes enabled so `/ar/` serves `ar/index.html`.

For nginx:

```nginx
location / {
  try_files $uri $uri/ $uri/index.html =404;
}
```

For Netlify or Cloudflare Pages, `public/_headers` is copied into `dist/` and applied automatically where supported.

## Before publishing

1. Change `baseUrl` in `content/site.json` to the real domain.
2. Replace the fictional phone, email, WhatsApp number, address and hours.
3. Replace or keep the SVG art in `public/visuals/`; every image slot accepts a real JPG, PNG or WebP through the content files.
4. Run `npm run check` and `npm run build` again.

No environment variables or secrets are needed.
