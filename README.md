# Al-Raya Law Firm & Legal Consultancy

A finished bilingual static website for a fictional Riyadh law firm, **مكتب الراية للمحاماة والاستشارات القانونية / Al-Raya Law Firm & Legal Consultancy**. Arabic is the default language; English is a complete second edition of every page.

The design direction is *quiet authority*: ivory paper, deep green-black ink, muted gold hairlines, generous margins, Amiri for display and IBM Plex Sans Arabic for reading. The pages are built to feel like a firm's letterhead rather than a generic template.

## Pages

| Page | Arabic | English | Purpose |
| --- | --- | --- | --- |
| Home | `/ar/` | `/en/` | Positioning, practice-area index, partner message, the animated emblem, principles, legal notes and consultation CTA |
| Practice areas | `/ar/practice-areas/` | `/en/practice-areas/` | Eight practice areas on one page with stable anchors, scope, typical matters, process and FAQ |
| Firm profile | `/ar/profile/` | `/en/profile/` | Firm profile and founding-partner CV, laid out as an A4 document with a print / save-as-PDF button |
| Contact | `/ar/contact/` | `/en/contact/` | Consultation request form, direct channels, office hours, illustrated location card |

The root `index.html` redirects to `/ar/`.

## Features

- **Bilingual by construction.** Every string is an `{ ar, en }` object. The language switch keeps the reader on the same page, including anchors and query strings where relevant. `<html lang dir>` is set per language and the layout uses logical CSS.
- **Signature section.** The firm's emblem is an original inline SVG built from four strokes: frame, banner, balance and foundation. It draws itself when it enters the viewport, each stroke is explained beside it, and a replay control redraws it. With reduced motion the complete mark is shown immediately.
- **Print-ready profile.** The profile page is an on-screen A4 sheet. `@media print` removes the site chrome, switches to white paper and prints the document cleanly. The visible print button opens the browser's print dialog, where “Save as PDF” produces the finished profile.
- **Consultation form.** Browser-side validation, a honeypot, a minimum-time trap, WhatsApp submission with a prepared message, and a success state. The optional form endpoint stays empty in this demo and can be connected later without touching the layout.
- **Area preselection.** A practice-area CTA such as `/ar/contact/?area=labour` preselects the area of law in the form.
- **Illustrated visuals.** Original SVGs for the hero still life, partner portrait and Riyadh location card. Every image slot is content-driven, so a real photograph can replace an SVG by changing one JSON object (with `src`, bilingual `alt`, `width` and `height`).
- **SEO.** Unique titles and descriptions, canonical URLs, `hreflang` ar/en/x-default, Open Graph and Twitter cards, JSON-LD for the firm, practice collection, profile page and contact page, a sitemap and robots file.
- **Accessibility.** Skip link, visible focus states, native details/accordions, labelled fields, keyboard-friendly controls, one h1 per page, 44px-class touch targets, reduced-motion support.
- **Security.** A strict CSP meta tag (`script-src 'self'`, no inline scripts or styles, no eval), security headers in `public/_headers`, external links with `rel="noopener"`, and no secrets in the repository.
- **Performance.** One CSS bundle and one small JavaScript module graph, self-hosted WOFF2 subsets with `font-display: swap`, preloaded reading and display fonts, lazy images below the fold, no CDN or third-party runtime.

## Stack

- Vite 8 + Tailwind CSS 4 (single stylesheet, custom design tokens and components)
- Small original vanilla-JS modules for the drawer, reveal, emblem, practice index, form and print action
- JSON content files, a small in-house template engine and a build script that writes real HTML files
- PHPUnit is not used; this LITE build is static by design

No other npm or Composer package is required. No PHP, database, CMS or admin panel is part of this build.

## Requirements

- Node 24 (or Node 22.12+) and npm 11.
- Git, for local version history.

## Run

```bash
npm install
npm run dev
```

Open the printed local address. `/ar/`, `/en/` and the four page pairs are served from the written HTML files.

```bash
npm run check     # page, SEO, link, asset, CSP, footer and feature checks
npm run build     # write dist/ with hashed CSS and JS
npm run preview   # serve dist/ with clean-URL handling
```

`npm run check` runs the page builder first, then checks every page in both languages. `npm run build` writes the deployable `dist/` directory.

## Edit content

### Brand, contacts and navigation

`content/site.json` holds the brand name and legal name, the logo SVG, the colour tokens used by the favicon and social card, the navigation, contact data, form settings, accessibility strings and the footer.

Keep `theme` in step with the `:root` palette in `src/styles/main.css`.

### Practice areas

`content/practice-areas.json` is the single source for the eight areas used by both the home page index and the practice-areas page. Each area has an `id` (also its anchor), number, title, summary, introduction, scope list, typical matters, three process steps and FAQ entries in both languages.

### Pages

`content/pages/*.json` holds the page-specific copy. Every object has exactly `ar` and `en`. Image slots are objects with `src`, bilingual `alt`, `width` and `height`; replace the SVG path or upload a JPG/PNG/WebP to `public/visuals/` and point `src` at it.

To add a page, add a template in `src/templates/pages/`, a content file in `content/pages/`, and an item in `site.nav` in `content/site.json`. The build writes both language versions and adds them to the sitemap.

### Typography and visuals

Fonts are self-hosted in `public/fonts/`: Amiri (display) and IBM Plex Sans Arabic (reading), both SIL OFL. SVG art lives in `public/visuals/`. The partner portrait and location card are original illustrations with bilingual alt text in the content files.

### Contact details

The demo uses fictional data only: `+966 50 000 0000`, `info@example.com`, WhatsApp `966500000000`, and the district-level address “حي العليا، الرياض / Al Olaya District, Riyadh”. Replace these in `content/site.json` before any real launch.

## Print the firm profile

Open `/ar/profile/` or `/en/profile/` and choose **طباعة / حفظ PDF** (Print / save PDF). The print stylesheet hides the header, footer, floating WhatsApp and toolbar, and prints the A4 document with the firm letterhead, partner CV and team list. The PDF test produces two A4 pages at the current content length.

## Screenshots

No screenshot images are committed, so the repository does not carry placeholder or out-of-date captures. To make real captures:

```bash
npm run preview -- --port 8204
```

Then capture `/ar/` and `/en/` at 375px and 1366px from a browser. The implementation was reviewed at 375, 768, 1024 and 1366 pixels with zero horizontal overflow and no broken images.

## Deploy

Upload `dist/` to any static host. Keep directory indexes enabled so `/ar/` serves `/ar/index.html`; `npm run preview` uses the configured clean-URL middleware. For nginx:

```nginx
location / {
  try_files $uri $uri/ $uri/index.html =404;
}
```

`public/_headers` is copied into `dist/_headers` for hosts that read that file. Set the real domain in `content/site.json` (`baseUrl`) before the final build. No server-side runtime is required.

## Ownership

The code and design are owned by Fedaa Mohamed until handover under a separate agreement. See `LICENSE` and `COPYRIGHT.md`. Fonts and build tools are covered by their own licences; see `THIRD-PARTY-NOTICES.md`.

---

# النسخة العربية

موقع ثابت مكتمل ثنائي اللغة لمكتب محاماة خيالي في الرياض: **مكتب الراية للمحاماة والاستشارات القانونية**. العربية هي اللغة الافتراضية، والإنجليزية نسخة كاملة من كل صفحة.

الاتجاه البصري هو «السلطة الهادئة»: ورق عاجي، وحبر أخضر داكن، وخطوط ذهبية رفيعة، ومساحات واسعة. خط العناوين أميري، وخط القراءة IBM Plex Sans Arabic. الصفحات مصممة لتشبه ورق المكتب الرسمي لا قالبًا عامًا.

## الصفحات

| الصفحة | العربية | الإنجليزية | الغرض |
| --- | --- | --- | --- |
| الرئيسية | `/ar/` | `/en/` | التموضع، وفهرس مجالات الممارسة، وكلمة الشريك، والشعار المتحرك، والمبادئ، والقراءات القانونية، ودعوة الاستشارة |
| مجالات الممارسة | `/ar/practice-areas/` | `/en/practice-areas/` | ثمانية مجالات في صفحة واحدة بروابط ثابتة، مع النطاق والحالات وخطوات العمل والأسئلة المتكررة |
| الملف التعريفي | `/ar/profile/` | `/en/profile/` | ملف المكتب وسيرة الشريك المؤسس بتنسيق A4 مع زر طباعة وحفظ PDF |
| اتصل بنا | `/ar/contact/` | `/en/contact/` | نموذج طلب استشارة، وقنوات مباشرة، وساعات الاستقبال، وبطاقة موقع مرسومة |

يوجّه `index.html` في الجذر إلى `/ar/`.

## أبرز المزايا

- **ثنائية اللغة من الأساس.** كل نص كائن `{ ar, en }`، ومفتاح اللغة ينقل الزائر إلى الصفحة نفسها. تُضبط لغة الصفحة واتجاهها، وتستخدم الواجهة خصائص CSS المنطقية.
- **قسم الشعار.** شعار المكتب رسم SVG أصلي من أربعة خطوط: الإطار، والراية، والميزان، والأساس. يُرسم عند ظهوره، ويشرح كل خط بجانبه، مع زر لإعادة الرسم. وعند تقليل الحركة يظهر كاملًا فورًا.
- **ملف جاهز للطباعة.** صفحة الملف ورقة A4 على الشاشة، ويزيل نمط الطباعة واجهة الموقع ويطبع المستند وحده. زر الطباعة الظاهر يفتح نافذة الطباعة حيث يمكن اختيار «حفظ بصيغة PDF».
- **نموذج الاستشارة.** تحقق في المتصفح، وحقل خفي، وفخ زمني، وإرسال إلى واتساب برسالة جاهزة، وحالة نجاح. يبقى رابط خدمة النماذج فارغًا في هذا العرض ويمكن ربطه لاحقًا دون تغيير الواجهة.
- **اختيار المجال مسبقًا.** رابط مثل `/ar/contact/?area=labour` يختار مجال القانون تلقائيًا في النموذج.
- **صور مرسومة.** رسومات SVG أصلية للمشهد الرئيسي، وصورة الشريك، وبطاقة موقع الرياض. كل موضع صورة يقبل صورة حقيقية بتغيير كائن واحد في ملف المحتوى مع النص البديل بالعربية والإنجليزية والأبعاد.
- **SEO.** عناوين وأوصاف فريدة، وcanonical، وhreflang، وOpen Graph، وبيانات JSON-LD، وخريطة موقع وrobots.
- **الوصول والأمان.** رابط تجاوز، وتركيز واضح، وعناصر أصلية، ونموذج موسوم، وCSP صارمة، ورؤوس أمان، وروابط خارجية آمنة.
- **الأداء.** حزمة CSS واحدة وحزمة JS صغيرة، وخطوط WOFF2 مستضافة محليًا، وتحميل مسبق لخط القراءة والعناوين، وصور مؤجلة، وبلا CDN أو أطر خارجية.

## التشغيل

```bash
npm install
npm run dev
npm run check
npm run build
npm run preview
```

## تعديل المحتوى

- الهوية والاتصال والتنقل: `content/site.json`.
- مجالات الممارسة الثمانية: `content/practice-areas.json`.
- نصوص الصفحات: `content/pages/*.json`.
- الألوان والخطوط والمكوّنات: `src/styles/main.css`.
- الخطوط: `public/fonts/`، والرسومات: `public/visuals/`.

كل بيانات الاتصال في هذا العرض خيالية، وتُستبدل قبل الإطلاق الحقيقي.

## الملكية

الكود والتصميم مملوكان لفداء محمد حتى التسليم بموجب اتفاق منفصل. راجع `LICENSE` و`COPYRIGHT.md`، وقائمة الخطوط والأدوات في `THIRD-PARTY-NOTICES.md`.
