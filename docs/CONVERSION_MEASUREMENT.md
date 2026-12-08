# Conversion measurement plan – Ilma-Karelia Oy

Nothing is measured in the demo: no analytics, pixels or tracking cookies are active, and
`track()` calls are no-ops. **No lab speed baseline was measured for the demo** (speed is covered
by the starter's built-in rules and `npm run check`).

## Primary metric

**Qualified quote requests per month** – form submissions (`form_submit_success`) plus calls to the
project manager, confirmed by the company as real LVI inquiries. A form start or a click is never
counted as a sale.

## Events already wired in the code

| Event | Where | Parameters |
|---|---|---|
| `cta_click` | every "Pyydä tarjous" button, sector/service links | `location`, `label` |
| `phone_click` | all phone links (header, hero, call bar, cards, footer, form note) | `location` |
| `email_click` | e-mail links | `location` |
| `form_start`, `form_validation_error`, `form_submit_success` | quote form (starter) | form id |
| `service_interest` | service selector on /palvelut | `service` |
| `directions_click` | "Katso reittiohjeet" | `location` |
| `map_load` | click-to-load map | – |
| `page_view` | each history entry (starter) | path |

No personal data is sent in events (the starter's sanitiser strips it).

## Levels

Micro-conversions (CTA, phone, e-mail clicks, map) → qualified inquiries (submitted forms and calls judged relevant by Petri) → won quotations/contracts (company CRM or spreadsheet) → revenue (company accounting). Only the first two can be measured on the website.

## Implementation requirements for production

- Choose a tool with the customer: GA4 (consent required) or a privacy-friendly cookieless alternative.
- Consent banner only if a consent-requiring tool is chosen; update the privacy notice.
- Ask Petri to note in each quote request whether it came from the website form or a website call ("Mistä löysitte meidät?").
- Baseline: the old site has no form and is set to noindex, so the current website-originated inquiry count is presumably near zero – record the first 3 months as the baseline.

## Optimisation ideas after launch

Hero headline variants (building types vs. "Ilmanvaihto ja LVI-urakat") · CTA wording "Pyydä tarjous" vs. "Kysy tarjousta" · form completion rate by field (is "Työn laatu" a barrier?) · share of mobile calls via the call bar · which sector page leads to most quote requests.
