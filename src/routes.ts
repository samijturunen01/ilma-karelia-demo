/**
 * PROJECT ROUTE REGISTRY – Ilma-Karelia Oy (Apollo). Pure data: also read by Playwright and Node.
 */
import { site } from '../site.config'
import { defineRoutes } from './core/routing/routes'
import { serviceJsonLd } from './core/seo/jsonld'

const area = ['Joensuu', 'Pohjois-Karjala']

export const routes = defineRoutes(
  [
    {
      id: 'home',
      path: '/',
      title: 'LVI- ja ilmanvaihtourakointi Joensuussa ja Pohjois-Karjalassa',
      description:
        'Ilma-Karelia Oy toteuttaa LVI-työt julkisiin, liike- ja teollisuusrakennuksiin Joensuussa ja Pohjois-Karjalassa vuodesta 1989: uudiskohteet, saneeraukset ja ilmanvaihdon parannukset. Pyydä tarjous.',
      nav: { label: 'Etusivu', order: 0 },
    },
    {
      id: 'services',
      path: '/palvelut',
      title: 'Palvelut – LVI-urakat, saneeraukset ja ilmanvaihdon parannukset',
      description:
        'Uudiskohteiden LVI-urakat, saneeraukset ja peruskorjaukset, ilmanvaihdon parannukset, muutostyöt, laajennukset sekä huollot ja korjaukset Pohjois-Karjalassa.',
      nav: { label: 'Palvelut', order: 10 },
      jsonLd: ({ url, siteUrl }) => [serviceJsonLd({ name: 'LVI-urakointi ja ilmanvaihtotyöt', description: 'LVI-asennukset, saneeraukset, ilmanvaihdon parannukset, muutostyöt, laajennukset, huollot ja korjaukset julkisiin, liike- ja teollisuusrakennuksiin.', url, siteUrl, areaServed: area })],
    },
    {
      id: 'sector-teollisuus',
      path: '/palvelut/teollisuus',
      title: 'Teollisuuden ja tuotantotilojen LVI-työt',
      description:
        'LVI- ja ilmanvaihtotyöt voimalaitoksiin, puhdastiloihin, elintarviketuotantoon ja teollisuuden laajennuksiin. Referensseinä mm. John Deere, PKS:n voimalaitokset ja Thermo Fisher.',
      breadcrumbLabel: 'Teollisuus',
      jsonLd: ({ url, siteUrl }) => [serviceJsonLd({ name: 'Teollisuuden LVI-työt', description: 'LVI- ja ilmanvaihtotyöt teollisuus- ja tuotantotiloihin, puhdastiloihin ja voimalaitoksiin.', url, siteUrl, areaServed: area })],
    },
    {
      id: 'sector-julkiset',
      path: '/palvelut/julkiset-rakennukset',
      title: 'Julkisten rakennusten LVI-urakat ja peruskorjaukset',
      description:
        'LVI-asennukset, muutostyöt, laajennukset ja peruskorjaukset kouluihin, virastoihin, seurakuntakeskuksiin sekä päivä- ja hoivakoteihin Pohjois-Karjalassa.',
      breadcrumbLabel: 'Julkiset rakennukset',
      jsonLd: ({ url, siteUrl }) => [serviceJsonLd({ name: 'Julkisten rakennusten LVI-työt', description: 'LVI-asennukset, muutostyöt, laajennukset, peruskorjaukset ja saneeraukset julkisiin rakennuksiin.', url, siteUrl, areaServed: area })],
    },
    {
      id: 'sector-liike',
      path: '/palvelut/liike-ja-asuinrakennukset',
      title: 'Liike-, toimi- ja asuinrakennusten LVI-työt',
      description:
        'LVI-työt kauppakeskuksiin, hotelleihin, toimitiloihin ja asunto-osakeyhtiöihin: uudiskohteet, peruskorjaukset ja laajennukset Joensuussa ja lähialueilla.',
      breadcrumbLabel: 'Liike- ja asuinrakennukset',
      jsonLd: ({ url, siteUrl }) => [serviceJsonLd({ name: 'Liike- ja asuinrakennusten LVI-työt', description: 'LVI-työt liike- ja toimitiloihin sekä asunto-osakeyhtiöihin.', url, siteUrl, areaServed: area })],
    },
    {
      id: 'references',
      path: '/referenssit',
      title: 'Referenssit – yli 60 toteutettua LVI-kohdetta',
      description:
        'Ilma-Karelian referenssit: voimalaitokset, puhdastilat, koulut, päiväkodit, kauppakeskukset ja asunto-osakeyhtiöt Joensuussa ja Itä-Suomessa. Suodata kohteet rakennustyypin mukaan.',
      nav: { label: 'Referenssit', order: 20 },
    },
    {
      id: 'company',
      path: '/yritys',
      title: 'Yritys – perheyritys LVI-alalla vuodesta 1989',
      description:
        'Ilma-Karelia Oy on joensuulainen perheyritys, jonka perustivat Pentti ja Matti Pitkänen vuonna 1989. Tutustu yritykseen, ihmisiin ja toimintatapaamme.',
      nav: { label: 'Yritys', order: 30 },
    },
    {
      id: 'contact',
      path: '/yhteystiedot',
      title: 'Yhteystiedot ja tarjouspyyntö',
      description:
        'Pyydä tarjous LVI-työstä tai soita: projektipäällikkö Petri Pitkänen 050 541 4938. Ilma-Karelia Oy, Rahtikatu 13, 80100 Joensuu. Laskutustiedot ja kartta.',
      nav: { label: 'Yhteystiedot', order: 40 },
    },
    {
      id: 'privacy',
      path: '/tietosuojaseloste',
      translationKey: 'privacy',
      title: 'Tietosuojaseloste',
      description: 'Miten Ilma-Karelia Oy:n verkkosivusto käsittelee henkilötietoja: rekisterinpitäjä, käsiteltävät tiedot, palveluntarjoajat, säilytysaika ja oikeutesi.',
    },
    {
      id: 'notFound',
      path: '/404',
      kind: 'notFound',
      title: 'Sivua ei löytynyt',
      description: 'Hakemaasi sivua ei löytynyt. Palaa etusivulle, katso palvelumme tai pyydä tarjous.',
    },
  ],
  site,
)
