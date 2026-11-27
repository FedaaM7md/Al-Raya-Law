# Security

## Static surface

The site has no server-side runtime, database, session, admin panel or file uploads. The attack surface is the static HTML, CSS, JavaScript, fonts and SVG assets, plus one client-side form.

## Content Security Policy

Every page carries a strict CSP meta tag:

- `default-src 'self'`
- `script-src 'self'` — no inline executable scripts, no external scripts, no `unsafe-eval`
- `style-src 'self'` — no inline style attributes and no `<style>` blocks
- `img-src 'self' data: blob:` — needed for the inline data-URI select arrow
- `font-src 'self'`
- `connect-src 'self'` — no third-party analytics
- `frame-src 'none'`
- `form-action 'self' https://wa.me`

The only inline `script` element is the inert JSON-LD data block. `npm run check` fails if an executable inline script, inline style, `unsafe-inline` or `unsafe-eval` appears.

## Headers

`public/_headers` provides, for static hosts that read it:

- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()`
- `Cross-Origin-Opener-Policy: same-origin`

Equivalent headers should be configured on nginx or Apache if the host does not read `_headers`.

## Form handling

- The consultation form validates in the browser before doing anything.
- A hidden honeypot field and a minimum-time trap silently reject low-effort bots.
- With an empty endpoint, the form opens WhatsApp with a prepared message; no data is sent to a server owned by this site.
- If a form service is configured later, its origin is added to `connect-src` and `form-action`, and the form posts `FormData` with `Accept: application/json`.
- The demo sends no email.
- The form asks for consent and keeps the submitted data in the browser until the WhatsApp hand-off.

## External links

Link previews, social links, the map link and the credit link open in a new tab with `rel="noopener"`. No third-party script, font, image or iframe is loaded at runtime.

## Secrets and personal data

There are no API keys, credentials, `.env` files or real client records in the repository. Contact details in the demo are fictional. The reserved `example.com` domain is used for the canonical base URL until launch.

## Dependencies

The runtime ships no third-party JavaScript. Build-time dependencies are Vite, Tailwind CSS and `@tailwindcss/vite`, all MIT. Fonts are OFL. See `THIRD-PARTY-NOTICES.md`.

## Reporting

This is a demonstration site. Before a real launch, review the CSP and headers on the chosen host, replace the fictional contact data and confirm the privacy notice required by the client's jurisdiction.
