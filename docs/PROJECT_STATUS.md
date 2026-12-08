# PROJECT STATUS – Ilma-Karelia Oy

_Keep this file current at every milestone (Master Prompt §20). A new session must be able to
continue from this file alone._

| | |
|---|---|
| Target company | Ilma-Karelia Oy (Y-tunnus 0772234-8), LVI contractor, Rahtikatu 13, Joensuu |
| Original website | https://www.ilma-karelia.fi/ (WordPress/Elementor) |
| Package | Apollo (multi-page) |
| Languages | fi |
| Mode | demo (noindex, mock form, "Konseptidemo" in footer) |
| Repository | `samijturunen01/ilma-karelia-demo` |
| Live demo | https://samijturunen01.github.io/ilma-karelia-demo/ |
| Starter | Hades Design Technical Starter v2.4.1 (`package.json → hadesStarter`), initialised 2026-12-08 |
| Instructions | `C:\VERKKOSIVUT\Prompt.md` (Apollo, no module). No additional user instructions. |

## Current phase

Done – demo deployed and verified (phase 14 handover).

## Conversion strategy (summary – full: `docs/CONVERSION_STRATEGY.md`)

B2B/public LVI contractor working by quotation. Primary goal: **quote request** (form on
`/yhteystiedot#lomake`, building/work type preselected from service CTAs). Secondary: call
project manager Petri Pitkänen 050 541 4938 (header, hero, mobile call bar), browse references,
directions. Trust: 69 named references, family company since 1989, AAA credit rating (2021, to
confirm), Luotettava Kumppani (to confirm), named people. No Google reviews exist → no review section.

## Brand kit

- **Logo colours** (measured with `npm run brand:colors` from `source-assets/original/website/logo-original.jpg`, the old site's `Logo.jpg`, 309 × 68): **#0361B5** (logo blue, 21.5 %), #035598 / #2472A5 / #60A1C9 / #C9F3FD are anti-aliasing and JPEG halo shades of the same blue; background white. One-colour logo designed for a light background → **light base**.
- **Tokens** (`src/styles/index.css @theme`):
  - `blue #0361B5` – logo colour (buttons, links, motif, focus). 6.2:1 on white.
  - `blue-deep #024A8C` – derived darker logo blue (hover).
  - `navy #071D36`, `navy-2 #0C2A4B` – derived very dark logo hue (dark sections, footer, call bar).
  - `ink #0E2238`, `slate #4E6175` – text, tinted toward the logo hue (5.9:1 on paper).
  - `paper #F4F7FA`, `mist #E6EDF4`, `line #C7D3DF` – neutrals tinted toward the logo blue.
  - `steel #9AA9B8` – galvanised steel of the company's spiral ducts (brand in the wild; decorative only).
  - `air #9DCBF2`, `air-soft #D9EBF9` – light logo blue for text/accents on navy (9.9:1).
- **Fonts:** Archivo Variable (self-hosted via `@fontsource-variable/archivo`, width + italic axes). Display: weight 820, **italic**, width 108 % – echoes the wordmark's heavy, slanted, slightly expanded caps. Body: Archivo regular, normal width. Eyebrows: uppercase, width 118 %, tracked.
- **Motif:** the logo's **up-arrow "I"** whose shaft runs into the **baseline bar under the whole name**, ending in the stacked "Oy" ring. On the site: a vertical shaft + arrowhead beside every page heading, the 10 px "duct line" under headings (`.duct`), the ring terminal in the hero, arrow-shaped eyebrow markers and the italic slant of the buttons (`.btn::before skewX(-11deg)`).
- **Brand in the wild:** no vehicles, signage or social media found. Company photos show galvanised spiral ducts and air handling units → steel greys and spiral-duct texture (closing CTA background).
- **Voice:** "me" + *sinä*; plain, matter-of-fact, friendly. Kept slogans: "Suunnittelut – asennukset – huollot – korjaukset", "Yhdessä kohti puhtaampaa ilmaa", "Puhutaan ilmanvaihdosta", "Mukavaa olla avuksi – kysy rohkeasti tarjousta!". Phrases: sovitussa ajassa, ammattitaidolla, laadusta tinkimättä, asiakasta kuunnellen.
- Favicon = arrow-I crop of the traced logo, white on logo blue (`public/favicon.svg`); theme-color #0361B5; `public/og.jpg` = logo + title + machine-room photo.

## Creative direction – "Ylävirta" (Updraft / duct line)

The wordmark is literally a duct diagram: air rises through the arrow and runs along the bar. The
site is built like an HVAC drawing sheet: faint plan grid behind the hero, ruled "schedules" for
references (numbered rows with category tags), a continuous blue duct line that carries the
headings, and heavy italic display type straight from the logo.

**Hero composition decision**
- Material inventory: 1 authentic 1600 × 1200 machine-room photo (old digicam, was published as a colour negative – restored), 1 × 1600 × 1066 steel detail, 3 small worksite photos (261–567 px), 1 spiral-duct close-up (531 × 709). The strongest proof is the **volume and variety of 69 named references**, not a single photo.
- Candidates: (A) text over full-bleed machine-room photo; (B) typography-led hero with the reference list as the hero; (C) **logo-geometry frame: H1 standing on the logo's duct line with the arrow-I as its left edge, the photo as a framed panel sitting on the same line** + reference schedule as the very next section.
- Chosen: **C**. A lost: 1600 px dim/noisy photo would need 2× enlargement for full-bleed and text over the dark duct forest would need a heavy scrim; and a single photo is not the strongest proof here. B lost: no image in the first screen undersells that the company does physical work and the reference list is too long for a first screen; it is used immediately below instead. No enlargement needed for C (frame ≤ ~470 CSS px).
- Measured: hero photo fully visible above the fold at 1920×1080, 1536×864, 1366×768, 1280×720, 1024×768, 390×844 and 360×740 (above the mobile call bar); arrowhead ≥ 12 px inside the hero and not overlapping text (browser test `tests/site/ilma-karelia.spec.ts → hero brand frame`).

**Signature moment** (CSS, `html.intro`, ≈1.4 s, once per fresh load): the arrow shaft rises from the duct line, the arrowhead lands, the duct line draws under the headline to the "Oy" ring and the machine-room photo is revealed upward like supply air. H1, lead, CTAs and nav never move or fade. Reduced motion → final state.

**Motion:** varied scroll reveals with transform/clip-path only (rise, wipe, lift, draw, stagger), service selector hover preview, button arrows lift on hover. No loaders or curtains.

## Pages

Etusivu `/` · Palvelut `/palvelut` (service tab selector with mouse hover preview) · Teollisuus `/palvelut/teollisuus` · Julkiset rakennukset `/palvelut/julkiset-rakennukset` · Liike- ja asuinrakennukset `/palvelut/liike-ja-asuinrakennukset` · Referenssit `/referenssit` (filter + search) · Yritys `/yritys` · Yhteystiedot `/yhteystiedot` (form first, contacts, office, click-to-load map, billing) · Tietosuojaseloste · 404.

## Completed features

Brand kit + traced logo · all pages · quote form (demo transport; Apps Script `Site.js` mirrors it, keys `name`/`email` as Code.js expects) · preselection `?kohde=` / `?tyo=` / `?palvelu=` · click-to-call everywhere + mobile call bar · structured data (HVACBusiness, Service, Breadcrumb) · privacy notice · customer docs and PDF report.

## Design decisions / known issues

- No live open status: weekdays of "Avoinna 7–16" are not stated anywhere (docs/CONTENT_SOURCES.md).
- No review section: no Google reviews; the old site's anonymous testimonials are not used.
- AAA / Luotettava Kumppani shown as text (not third-party badge images) until confirmed.
- Logo traced from a 309 px JPEG: faithful but edges are slightly softer than a vector original would be. If the customer has the original vector file, swap `public/brand/logo.svg`.
- `font-mono` row numbers use the system monospace stack (decorative).

## Asset permissions

All images are the company's own from its website (authorised, `docs/ASSET_PROVENANCE.md`). No stock, AI or third-party photos. No temporary images to replace (`docs/IMAGE_REPLACEMENT_LIST.md` lists optional additions).

## Testing status (2026-12-08)

`npm run validate` passes: lint, typecheck, 141 unit tests (1 skipped), build (9 routes + 404), `check-dist` 0 errors / 0 warnings, secret scan clean, 140 Playwright tests passed (6 skipped by design: mouse-only hover test on mobile, etc.) across desktop, mobile and production-preview. Review screenshots inspected at 1440 and 390 px; first screens measured at all required sizes; word-break scan of display text found no broken words. `docs/REDESIGN_IMPROVEMENTS.pdf` (5 pages) generated and every page inspected.

## Deployment status

- 2026-12-08: repository https://github.com/samijturunen01/ilma-karelia-demo created (public), Pages source = GitHub Actions, repository variable `DEPLOY_ENABLED=true` (this repository only).
- Deploy workflow passed (verify:deploy + full test suite in CI) → **live at https://samijturunen01.github.io/ilma-karelia-demo/**.
- Live checks: home 200, nested route 200, unknown URL 404, `noindex, nofollow` present, "Konseptidemo" in footer. `LIVE_URL=https://samijturunen01.github.io npx playwright test`: desktop 71 passed / 3 skipped, mobile 65 passed / 3 skipped.

## Next recommended action

Customer presentation. Before production: confirm the items in `docs/CONTENT_SOURCES.md → To confirm`, retention period for the privacy notice, production domain, Apps Script + invisible Turnstile (`npm run turnstile -- create`), analytics decision, update the Google Business Profile phone number.
