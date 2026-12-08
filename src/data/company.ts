/**
 * Verified company facts and shared copy (sources: docs/CONTENT_SOURCES.md).
 * Business ID, address and line of business are confirmed in the Finnish Trade Register (PRH/YTJ).
 */
import type { SectorId } from './references'

export const company = {
  name: 'Ilma-Karelia Oy',
  founded: 1989,
  businessId: '0772234-8',
  address: { street: 'Rahtikatu 13', postalCode: '80100', city: 'Joensuu' },
  /** Office phone and opening time as given on the company's contact page ("Avoinna: 7-16"). */
  office: { phone: '010 322 8060', hours: '7–16' },
  billing: {
    eInvoice: '003707722348',
    operator: '003721291126',
  },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ilma-Karelia+Oy+Rahtikatu+13+80100+Joensuu',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Rahtikatu+13%2C+80100+Joensuu',
  mapEmbedUrl: 'https://maps.google.com/maps?q=Ilma-Karelia%20Oy%2C%20Rahtikatu%2013%2C%2080100%20Joensuu&z=15&output=embed&hl=fi',
} as const

export interface Person {
  id: string
  name: string
  role: string
  phone: string
  email: string
  note: string
}

/** Contact people exactly as listed on the old website (titles as given there). */
export const people: readonly Person[] = [
  {
    id: 'petri',
    name: 'Petri Pitkänen',
    role: 'Projektipäällikkö',
    phone: '050 541 4938',
    email: 'petri.pitkanen@ilma-karelia.fi',
    note: 'Tarjouspyynnöt, urakat ja aikataulut',
  },
  {
    id: 'pentti',
    name: 'Pentti Pitkänen',
    role: 'Toimitusjohtaja',
    phone: '0500 724 511',
    email: 'pentti.pitkanen@ilma-karelia.fi',
    note: 'Yrityksen perustaja',
  },
]

export const primaryContact = people[0]

/** The company's own four-word summary of what it does (old website hero). */
export const workPhases = ['Suunnittelut', 'Asennukset', 'Huollot', 'Korjaukset'] as const

/* ------------------------------------------------------------------------------------------------
 * Services – every item is stated on the company's own website (Palvelut, Etusivu, Yritys).
 * `workType` is the value preselected in the quote form.
 * ---------------------------------------------------------------------------------------------- */
export interface Service {
  id: string
  workType: string
  title: string
  short: string
  body: string
  forWhom: string
  includes: readonly string[]
  /** Reference names from the company's own list that match the service by their wording. */
  examples: readonly string[]
}

export const services: readonly Service[] = [
  {
    id: 'uudiskohteet',
    workType: 'uudiskohde',
    title: 'Uudiskohteiden LVI-urakat',
    short: 'Lämpö, vesi ja ilmanvaihto uuteen rakennukseen – suunnittelusta asennukseen.',
    body:
      'Toteutamme uudisrakennusten LVI-työt julkisiin, liike- ja teollisuusrakennuksiin. Mukaan saat myös LVI-ratkaisujen suunnittelun, jotta kokonaisuus etenee yhden tekijän kanssa sovitussa ajassa.',
    forWhom: 'Rakennuttajille, pääurakoitsijoille ja yrityksille, jotka rakentavat uutta.',
    includes: ['Lämpö-, vesi- ja ilmanvaihtoasennukset', 'LVI-ratkaisujen suunnittelu', 'Toteutus sovitussa aikataulussa'],
    examples: ['Liperin uusi yläkoulu, Ylämylly', 'Kontiolahden seurakuntakeskus', 'Outokummun sote- ja pelastusasema'],
  },
  {
    id: 'saneeraukset',
    workType: 'saneeraus',
    title: 'Saneeraukset ja peruskorjaukset',
    short: 'Vanhan LVI-tekniikan uusiminen käytössä olevaan rakennukseen.',
    body:
      'Peruskorjauksessa LVI-työt tehdään usein rakennukseen, jonka pitäisi palvella käyttäjiään koko ajan. Kuuntelemme tilaajan toiveet ja toteutamme saneeraukset sovitusti, ammattitaidolla ja laadusta tinkimättä.',
    forWhom: 'Kiinteistönomistajille, kunnille, seurakunnille ja asunto-osakeyhtiöille.',
    includes: ['LVI-saneeraukset', 'Peruskorjausten LVI-työt', 'Energiatehokkaat saneerausratkaisut'],
    examples: ['Joensuun kaupungintalon saneeraus', 'Itä-Suomen lääninhallituksen peruskorjaus', 'Kanervalan päiväkodin peruskorjaus'],
  },
  {
    id: 'ilmanvaihto',
    workType: 'ilmanvaihdon-parannus',
    title: 'Ilmanvaihdon parannukset',
    short: 'Toimivampi ilmanvaihto tiloihin, joissa nykyinen ei enää riitä.',
    body:
      'Ilmanvaihto on nimemme ensimmäinen sana. Parannamme ja uusimme ilmanvaihtoa julkisissa rakennuksissa, toimitiloissa ja tuotantotiloissa – myös vaativissa kohteissa, kuten puhdastiloissa, voimalaitoksissa ja elintarviketuotannossa.',
    forWhom: 'Tiloille, joiden käyttö on muuttunut tai joiden ilmanvaihto halutaan ajan tasalle.',
    includes: ['Ilmanvaihtoasennukset', 'Ilmanvaihdon parannukset ja uusimiset', 'Puhdastilojen LVI-työt'],
    examples: ['PKS-Puntarikosken Voimalaitos, ilmanvaihdon parannus', 'HK-Scan Finland Outokumpu, ilmanvaihdon uusiminen', 'Thermo Fisher puhdastila'],
  },
  {
    id: 'laajennukset',
    workType: 'muutostyo-laajennus',
    title: 'Muutostyöt ja laajennukset',
    short: 'LVI-työt, kun tila laajenee tai sen käyttötarkoitus muuttuu.',
    body:
      'Kun tuotanto kasvaa tai tila otetaan uuteen käyttöön, myös lämmön, veden ja ilmanvaihdon on muututtava mukana. Toteutamme laajennusten, muutostöiden ja tuotantotilamuutosten LVI-työt teollisuudelle, tuotantolaitoksille ja toimitiloihin.',
    forWhom: 'Teollisuudelle, tuotantolaitoksille ja kasvaville yrityksille.',
    includes: ['Laajennusten LVI-työt', 'Muutostyöt', 'Tuotantotilamuutokset'],
    examples: ['John Deere laajennukset 2021–2022', 'Porokylän Leipomon laajennus', 'Philips Medisize tuotantotilamuutokset'],
  },
  {
    id: 'huollot',
    workType: 'huolto-korjaus',
    title: 'Huollot ja korjaukset',
    short: 'Lämmön, veden ja ilmanvaihdon huolto- ja korjaustyöt.',
    body:
      'Meillä on vuosikymmenten kokemus lämmön, veden ja ilmanvaihdon korjaus- ja huoltotöistä. Teemme töitä niin isompiin kuin pienempiin kohteisiin – kysy rohkeasti, vaikka kyse ei olisi suuresta urakasta.',
    forWhom: 'Kiinteistöille ja yrityksille, joiden järjestelmä tarvitsee korjausta tai huoltoa.',
    includes: ['LVI-järjestelmien korjaukset', 'Huoltotyöt', 'Isommat ja pienemmät kohteet'],
    examples: [],
  },
]

/* ------------------------------------------------------------------------------------------------
 * Building-type pages.
 * ---------------------------------------------------------------------------------------------- */
export interface Sector {
  id: SectorId
  routeId: string
  path: string
  kind: string
  label: string
  short: string
}

export const sectors: readonly Sector[] = [
  {
    id: 'teollisuus',
    routeId: 'sector-teollisuus',
    path: '/palvelut/teollisuus',
    kind: 'teollisuus',
    label: 'Teollisuus ja tuotantotilat',
    short: 'Voimalaitokset, puhdastilat, elintarviketuotanto ja teollisuuden laajennukset.',
  },
  {
    id: 'julkiset',
    routeId: 'sector-julkiset',
    path: '/palvelut/julkiset-rakennukset',
    kind: 'julkinen',
    label: 'Julkiset rakennukset',
    short: 'Koulut, virastot, seurakuntakeskukset, liikuntatilat sekä päivä- ja hoivakodit.',
  },
  {
    id: 'liike',
    routeId: 'sector-liike',
    path: '/palvelut/liike-ja-asuinrakennukset',
    kind: 'liike',
    label: 'Liike-, toimi- ja asuinrakennukset',
    short: 'Kauppakeskukset, hotellit, toimitilat ja asunto-osakeyhtiöt.',
  },
]

/** Credentials shown on the old website. Both need the customer's confirmation (see docs). */
export const credentials = {
  aaa: { title: 'AAA-luottoluokitus', detail: 'Korkein luottoluokitus, Bisnode 2021' },
  partner: { title: 'Luotettava Kumppani', detail: 'Tilaajavastuulain mukaiset selvitykset' },
} as const
