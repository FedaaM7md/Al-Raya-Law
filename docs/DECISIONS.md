# Decisions

This file records the choices behind the Al-Raya build. It is intentionally short and specific to this project.

## LITE scope, static delivery

The approved scope is a polished static site: four page pairs, no PHP, database, admin panel or login. Content lives in JSON, the build writes real HTML files under `/ar/` and `/en/`, and the runtime is a small original JavaScript bundle. This keeps the demo fast, portable and easy to hand over.

## Four pages, one continuous voice

The public brief lists more sections than the LITE scope allows. The four agreed pages absorb the important material:

- the home page carries positioning, the practice-area index, the partner message, the “شعارنا” story, the principles, legal notes and the consultation CTA;
- the practice-areas page combines all eight areas with anchors, so the firm still presents the full service list;
- the profile page carries the firm profile, the founding partner's CV and the five-person team;
- the contact page carries the consultation form, channels and map card.

There are no dead links to pages that do not exist.

## “Quiet authority” as a visual system

The firm is represented by ivory paper, deep green-black ink, muted gold hairlines and generous margins. Amiri is used for display text in both languages, IBM Plex Sans Arabic for body text. English receives modest tracking where it helps small labels; Arabic never receives tracking, uppercase treatment or a monospace face.

The header is a piece of letterhead: a thin location/issue strip, a centred wordmark with the banner emblem, a gold rule and rectangular controls. Buttons and cards are square, not pill-shaped, to keep the tone formal.

## The emblem is the signature section

The mark is original and built from four strokes: a pointed arch (the frame that holds trust), a banner (the name and direction), a scale (facts weighed before opinion) and a foundation (text and rule). The SVG is inline and each layer is a real path with `pathLength="1"`. When the section enters the viewport, JavaScript adds one layer class at a time and marks the corresponding explanation. The full mark is visible without JavaScript and immediately under reduced motion. A replay button restarts the sequence.

The logo and favicon reuse the same construction at small sizes, so the identity is consistent from the 2.45rem header mark to the large section drawing.

## A4 profile, real print styles

The firm profile is not a styled web page pretending to be a document. It is an A4 sheet at 210 × 297 mm with a letterhead, sections, a CV and a team list. A visible print button calls `window.print()`. The print stylesheet hides the header, footer, floating WhatsApp, toolbar and footnote, removes the paper texture and shadow, sets white paper and A4 margins, and keeps facts, timeline rows and team rows from breaking mid-item. The tested output is two A4 pages.

## Forms without a backend

The consultation form validates in the browser, uses a honeypot and a minimum-time trap, and opens WhatsApp with a formatted message. `site.form.endpoint` is empty by default; if a form service is connected later, the same form posts `FormData` there and the build adds that origin to `connect-src`. No email is sent by the demo.

The practice-area CTA appends `?area=<id>`; a small module preselects the matching option. The form remains usable without that query string.

## Content model

`content/site.json` holds brand, contacts, navigation, footer and form settings. `content/practice-areas.json` is shared by the home index and the practice-areas page, so the eight areas cannot drift apart. `content/pages/*.json` holds the page-specific copy. Every translatable string is an `{ ar, en }` object, and image slots are content-driven so real photographs can replace the SVG art without template changes.

## SEO and security

Canonical, hreflang and Open Graph use `site.baseUrl`; the demo uses a reserved example domain. Each page supplies a fitting JSON-LD type: `LegalService`, `CollectionPage`, `ProfilePage` and `ContactPage`. The sitemap, robots file and favicon are written or checked by the build.

CSP is a meta tag with `script-src 'self'`, `style-src 'self'`, no `unsafe-inline` and no `unsafe-eval`. The only inline script is inert JSON-LD. `public/_headers` supplies the usual security headers for static hosts that read it. External links use `rel="noopener"`.

## Performance

There are no runtime fonts, scripts or images from a CDN. Fonts are self-hosted WOFF2 subsets; the body and display fonts for the active language are preloaded. The final build is one CSS file and one JS file (about 68 KB combined before compression at the time of writing). Reveal and emblem motion are progressive enhancements, and reduced motion removes both.

## Verification

`npm run check` verifies the four page pairs, titles, descriptions, canonical, hreflang, JSON-LD, internal links and anchors, local assets, strict CSP, absence of inline styles or executable inline scripts, image alt text, the footer copyright and credit, the sitemap, robots, fonts and the signature/profile/contact features. It fails the build instead of silently warning.

The visual review used a real Chromium build at 375, 768, 1024 and 1366 px. All 32 page/width combinations reported no horizontal overflow; all fonts loaded; no image was broken. Print media was reviewed at A4 width, and `--print-to-pdf` produced two pages with no site chrome.
