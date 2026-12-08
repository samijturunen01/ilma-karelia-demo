# Content sources – Ilma-Karelia Oy

Research date: **2026-12-08**. Internal document (not customer-facing).

## Sources checked

| Source | URL | Result |
|---|---|---|
| Existing website (WordPress + Elementor) | https://www.ilma-karelia.fi/ – pages Etusivu, Palvelut, Yritys, Referenssit, Yhteystiedot, Tietosuojaseloste (via `/wp-json/wp/v2/pages`) | Primary source for services, references, people, contact and billing details |
| Wayback Machine | `web.archive.org` CDX for ilma-karelia.fi | 2022 site had the same 309 × 68 logo, the AAA badge and stock images – no larger logo |
| Finnish Trade Register (PRH/YTJ open data) | https://avoindata.prh.fi/opendata-ytj-api/v3/companies?businessId=0772234-8 | Name, Business ID, address, line of business confirmed |
| Google Business Profile | `https://www.google.com/maps/search/Ilma-Karelia+Oy+Rahtikatu+13+Joensuu?hl=fi` (preloaded data request) | Listing found (see below) – no reviews, no hours, no description, only Street View imagery |
| Facebook | searched "Ilma-Karelia", "Ilma-Karelia Oy", "ilmakarelia", "ilma karelia joensuu" with the signed-in Chrome | **No company page found** |
| Instagram / LinkedIn company page | web search | None found. The old site links to Petri Pitkänen's personal LinkedIn profile (not used) |
| Fonecta directory | https://fonecta.fi/profiili/ilma-karelia-oy-lvi-liike/139183 | Confirms Rahtikatu 13 and 010 322 8060 |

## Verified facts used on the website

| Fact | Value | Source |
|---|---|---|
| Official name | Ilma-Karelia Oy | PRH, website |
| Business ID | 0772234-8 (shown as "07722348" on the old site) | PRH |
| Trade register entry | 21.3.1990 | PRH |
| Founded | 1989, by Pentti and Matti Pitkänen | Website (Yritys, Etusivu, Referenssit). The register entry is from 1990; the company consistently states 1989 – see "To confirm" |
| Line of business | 43220 Lämpö-, vesijohto- ja ilmastointiasennus | PRH |
| Address | Rahtikatu 13, 80100 Joensuu (postal and visiting) | PRH, website, Google |
| Office phone | 010 322 8060, "Avoinna: 7-16" | Website contact page + footer, Fonecta |
| Petri Pitkänen | Projektipäällikkö, 050 541 4938, petri.pitkanen@ilma-karelia.fi | Website |
| Pentti Pitkänen | Toimitusjohtaja, 0500 724 511, pentti.pitkanen@ilma-karelia.fi | Website |
| Leadership | "toiminta on jatkunut Pentin poika Petri Pitkäsen johdolla" | Website (Yritys) |
| Billing | Verkkolaskuosoite 003707722348, operaattoritunnus 003721291126 | Website contact page |
| Service area | Joensuu ja koko Pohjois-Karjala | Website; references also in Kuopio, Tuusniemi, Imatra |
| Services | Suunnittelut – asennukset – huollot – korjaukset; lämmön, veden ja ilmanvaihdon korjaus-, huolto- ja asennustyöt; julkis-, liike- ja teollisuusrakennusten uudis- ja saneerauskohteet; ilmanvaihdon parannukset, muutostyöt, laajennukset, peruskorjaukset, saneeraukset; energiatehokkaat saneerausratkaisut; LVI-suunnittelu ja asennus uusiin rakennuksiin; "palvelut niin isompiin kuin pienempiin kohteisiin" | Website (Etusivu, Palvelut, Yritys) |
| References | 69 named projects in 8 groups, transcribed in `src/data/references.ts` | Website /referenssit/ ("mm. seuraavia työkohteita") |

## Google Business Profile (checked 2026-12-08)

- Name: Ilma-Karelia Oy · Category: Urakoitsija · Address: Rahtikatu 13, 80100 Joensuu
- Coordinates 62.6267408, 29.7546769 · Place ID ChIJ79EFfO-Gm0YRZ4kPuoIB8zw
- **Phone on the listing: 013 897154** (differs from the website's 010 322 8060; the website footer lists fax (013) 897 156)
- Website link: http://www.ilma-karelia.fi/
- No rating, no reviews, no opening hours, no owner description, no photos uploaded by the business (only Street View, not used).
- → No review section on the new site.

## Brand voice notes

- The company speaks as **"me"** (Olemme, Tarjoamme, Toteutamme) and addresses the reader as **sinä** ("asiantuntijamme ovat valmiina auttamaan sinua", "sinäkin voit olla yksi heistä").
- Tone: plain, matter-of-fact, friendly; recurring phrases: *sovitussa ajassa*, *ammattitaidolla*, *laadusta tinkimättä*, *kilpailukykyiseen hintaan*, *asiakasta aina kuunnellen*, *luotettava*.
- Existing slogans kept: **"Suunnittelut – asennukset – huollot – korjaukset"**, **"Yhdessä kohti puhtaampaa ilmaa"**, **"Puhutaan ilmanvaihdosta"**, **"Mukavaa olla avuksi, kysy rohkeasti tarjousta!"**.

## Not used / to confirm with the customer

| Item | Why | Where it would matter |
|---|---|---|
| Founding year 1989 vs trade register 1990 | Register entry 21.3.1990; company says 1989 | "vuodesta 1989" throughout |
| AAA credit rating | Old site shows a "Korkein luottoluokitus ©Bisnode 2021" badge and calls the company "AAA-sertifioitu". AAA is a credit rating, not a certification, and the badge is from 2021. Not publicly verifiable without a login | Home, Yritys – shown as "AAA-luottoluokitus, Bisnode 2021" |
| Luotettava Kumppani membership | Logo on the old site; Vastuu Group's public check needs JavaScript/login – not verified | Home, Yritys |
| Weekdays of "Avoinna 7–16" | Days not stated; therefore no live open/closed status | Footer, contact page |
| Phone on Google (013 897154) | Conflicts with 010 322 8060; probably an old number – customer should update the Google listing | Google profile |
| Fax (013) 897 156 | Probably outdated; not shown | – |
| Roles: Pentti toimitusjohtaja, Petri projektipäällikkö vs. "Petrin johdolla" | Titles as listed on the site; leadership text says Petri leads | Yritys, contacts |
| "(LVI)" marking in the reference list | Meaning not explained on the old site; shown as-is with a neutral note | Referenssit, sector pages |
| Four anonymous testimonials ("Miksi valita meidät?" 1–4, Yritys page) | No names, dates or source – cannot be verified; not used. Ask for named, approved quotes | – |
| Old site claims "Toteutamme kaikki projektimme sovitussa ajassa" | Company promise; used in the company's own voice, not as a guarantee | Home, Yritys |
| Projects' years, scopes and customer outcomes | Not in any source (except John Deere 2021–2022) | – |
| Whether the photos on the old site show the company's own work sites | The old site presents them as its own; origin not stated | All photos |
| Employees | Fonecta lists 6 (2025) – not shown | – |

## Content on the old site that is not migrated

- External links from the reference list to third-party sites (incl. a hotel link with advertising tracking parameters) – not needed.
- Links to Vastuu Group blog articles ("Mikä on luotettava kumppani?", "Tilaajavastuu") – summarised in one sentence on the Yritys page instead.
- Default WordPress post "Hello world!" (2024-12-12) and the generic WordPress privacy text – not migrated; the new site has its own privacy notice.
- Petri Pitkänen's personal LinkedIn link – not used (personal profile).

## Quotes from the existing website (no "read more" links; sources recorded here)

- "Suunnittelut - asennukset - huollot - korjaukset" – https://www.ilma-karelia.fi/
- "Yhdessä kohti puhtaampaa ilmaa" – https://www.ilma-karelia.fi/yritys/
- "Puhutaan ilmanvaihdosta" – https://www.ilma-karelia.fi/
- "Mukavaa olla avuksi, kysy rohkeasti tarjousta!" – https://www.ilma-karelia.fi/yhteystiedot/
- Service sentences on Palvelut and sector pages paraphrase https://www.ilma-karelia.fi/palvelut/ and https://www.ilma-karelia.fi/yritys/
