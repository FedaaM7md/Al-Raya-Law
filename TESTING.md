# Testing

Date of the recorded run: **27 November 2026**.
Environment: Windows, Node.js 24.12.0, npm 11, Chromium headless at 375, 768, 1024 and 1366 px.

## Static checks

Command:

```bash
npm run check
```

Final output:

```text
Pages written: 8 HTML files (4 pages × 2 languages).
Wrote: index.html redirect, sitemap.xml, robots.txt, favicon.svg, og-image.png

Check passed: 4 page pair(s), 8 HTML files, 658 assertions, 0 warning(s).
```

The check covers, in both languages: page existence, `<html lang dir>`, unique title and description, canonical, ar/en/x-default hreflang, Open Graph, JSON-LD validity, exactly one h1, unique ids, the strict CSP, absence of executable inline scripts and inline styles, image alt text, internal links and anchors, local assets, footer copyright and credit, sitemap, robots, the eight practice areas, the four emblem layers, the print button, the A4 sheet, the consultation form and the self-hosted fonts.

## Build

```bash
npm run build
```

Final output (trimmed to the page and asset lines):

```text
dist/index.html                     2.15 kB
dist/en/profile/index.html         26.24 kB
dist/en/contact/index.html         28.08 kB
dist/ar/profile/index.html         29.99 kB
dist/ar/contact/index.html         31.30 kB
dist/en/index.html                 36.47 kB
dist/ar/index.html                 40.88 kB
dist/en/practice-areas/index.html  52.24 kB
dist/ar/practice-areas/index.html  59.99 kB
dist/assets/style-CMcU-NhR.css     60.13 kB
dist/assets/main-DsVk5HgT.js        8.50 kB
✓ built in 1.06s
```

CSS + JS: about 68.6 KB before compression, within the LITE performance target.

## Browser verification

Real Chromium runs against `vite preview --port 8204`:

- **Layout:** 8 page files × 4 widths (375/768/1024/1366) = 32 combinations. `scrollWidth` equalled `innerWidth` in every case; **0 horizontal overflow**.
- **Fonts and images:** `document.fonts.check` returned true for Amiri and IBM Plex Sans Arabic. Broken or incomplete images: **0**.
- **Emblem:** after scrolling to the section, four layers were on and four steps were done. Replay reset the mark and redrew it to four layers. With `prefers-reduced-motion: reduce`, four layers were on immediately and no reveal element remained hidden.
- **Drawer:** opening the menu exposed four navigation links; the close control closed it.
- **Practice page:** eight area blocks, eight index links, all anchors resolve. A CTA points to `/ar/contact/?area=commercial`.
- **Contact form:** `/ar/contact/?area=labour` preselects “labour”. Empty submission produced five field errors plus the summary and focused the name field. A valid submission hid the form, showed the success panel, and produced a WhatsApp URL with the localized area title and all entered fields. The honeypot and minimum-time trap are present.
- **Print:** the print button called `window.print()` once. Print media hid the site header, footer and toolbar, showed the A4 sheet at 794 px and no broken image. `--print-to-pdf` produced a valid 2-page PDF of about 107 KB.
- **Console:** zero uncaught exceptions during the interaction run.

## Visual review

Captures were taken at 1366 and 375 px for the home, practice areas, profile and contact pages in Arabic, and at 1366 px for the English home page. The review covered the header at both sizes, the sticky WhatsApp control, the practice index, the A4 sheet, the form and map card, the footer, and the emblem at several stages of its drawing. Temporary captures and browser profiles were removed after the review and are not part of the repository.
