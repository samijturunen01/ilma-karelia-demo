/**
 * Reference projects – transcribed word for word from the company's own reference list
 * (old website /referenssit/, checked 2026-12-08, docs/CONTENT_SOURCES.md). Group names are the
 * company's own. `lvi: true` = the list marks the project with "(LVI)". No years, scopes or
 * outcomes are added: only John Deere's extension carries a year in the source.
 */

export type SectorId = 'teollisuus' | 'julkiset' | 'liike'

export interface ReferenceGroup {
  id: string
  sector: SectorId
  label: string
  items: readonly { name: string; lvi?: boolean }[]
}

export const referenceGroups: readonly ReferenceGroup[] = [
  {
    id: 'voimalaitokset',
    sector: 'teollisuus',
    label: 'Teollisuuslaitokset ja voimalaitokset',
    items: [
      { name: 'John Deere laajennukset 2021–2022' },
      { name: 'PKS-Kuurnan Voimalaitos vaiheet 1 ja 2', lvi: true },
      { name: 'PKS-Puhoksen Voimalaitos', lvi: true },
      { name: 'PKS-Puntarikosken Voimalaitos, ilmanvaihdon parannus' },
      { name: 'Meritaito Viittatehdas, purunpoistojärjestelmä' },
      { name: 'PKS-Saarion voimalaitos' },
    ],
  },
  {
    id: 'puhdastilat',
    sector: 'teollisuus',
    label: 'Puhdastilat ja tuotantotilat',
    items: [
      { name: 'Medisize puhdastilat' },
      { name: 'Thermo Fisher puhdastila', lvi: true },
      { name: 'Muottituote puhdastilamuutokset' },
      { name: 'Valukumpu puhdastila 3' },
      { name: 'Philips Medisize tuotantotilamuutokset' },
    ],
  },
  {
    id: 'elintarvike',
    sector: 'teollisuus',
    label: 'Leipomot ja elintarviketuotanto',
    items: [
      { name: 'Puljonki ”Roast It” laajennus' },
      { name: 'Porokylän Leipomon laajennus' },
      { name: 'Kotileipomo Riikonen toimitilat' },
      { name: 'HK-Scan Finland Outokumpu, ilmanvaihdon uusiminen' },
      { name: 'HK-ruokatalo Outokumpu' },
    ],
  },
  {
    id: 'teollisuuden-laajennukset',
    sector: 'teollisuus',
    label: 'Teollisuuden laajennukset ja korjaukset',
    items: [
      { name: 'John Deere hitsaamon ja kokoonpanon uusiminen', lvi: true },
      { name: 'John Deere toimistolaajennus', lvi: true },
      { name: 'Outotec Turula toimiston peruskorjaus' },
      { name: 'Outotec Turula laajennus' },
      { name: 'Alsiva laajennus 2' },
      { name: 'Hanza Levyprofiili pesuhalli', lvi: true },
      { name: 'Abloy pintakäsittely', lvi: true },
      { name: 'AMT-veneet', lvi: true },
      { name: 'Alkalointilaitos', lvi: true },
      { name: 'Kaskihalli', lvi: true },
      { name: 'Perlos Tools', lvi: true },
      { name: 'Perlos Maalaamo', lvi: true },
      { name: 'Koli, kalankäsittely', lvi: true },
      { name: 'Pohjois-Karjalan Kirjapaino Oyj Colorman, laajennus' },
    ],
  },
  {
    id: 'julkiset',
    sector: 'julkiset',
    label: 'Julkiset rakennukset',
    items: [
      { name: 'Liperin uusi yläkoulu, Ylämylly' },
      { name: 'Riveria Niskalan yksikön muutokset', lvi: true },
      { name: 'PKS-pääkonttorin saneeraus', lvi: true },
      { name: 'Kontiolahden seurakuntakeskus' },
      { name: 'Polvijärven vapaa-aikatalo' },
      { name: 'Lieksan liikuntakeskus' },
      { name: 'Joensuun kaupungintalon saneeraus' },
      { name: 'Itä-Suomen lääninhallituksen peruskorjaus', lvi: true },
      { name: 'Lyseon peruskoulu' },
      { name: 'Peltolan ammattikoulu G-talo', lvi: true },
    ],
  },
  {
    id: 'hoiva',
    sector: 'julkiset',
    label: 'Päivä- ja hoivakodit',
    items: [
      { name: 'Outokummun palvelutalo' },
      { name: 'Hoivakoti Virkkula, Kontiolahti' },
      { name: 'Penttilän päiväkoti' },
      { name: 'Marjalan päiväkoti' },
      { name: 'Reijolan päiväkoti' },
      { name: 'Kanervalan päiväkodin peruskorjaus', lvi: true },
    ],
  },
  {
    id: 'liike',
    sector: 'liike',
    label: 'Liike- ja toimitilat',
    items: [
      { name: 'Hotelli Lietsu' },
      { name: 'Citymarket Imatra' },
      { name: 'Kauppakeskus Centrum, peruskorjaus ja laajennus' },
      { name: 'Tikkapysäköinti', lvi: true },
      { name: 'Tapionkulma, elokuvateatteri' },
      { name: 'K-Supermarket Lehmo', lvi: true },
      { name: 'Würth-center Outokumpu' },
      { name: 'Heikkinen Yhtiöt toimitilat, Joensuu' },
      { name: 'Kiitoautot Kuopion toimitilat' },
      { name: 'Tulikiven kivikeskus, Juuka' },
      { name: 'Riverpark peruskorjaus', lvi: true },
      { name: 'Enerke toimitilat, Tuusniemi' },
      { name: 'Torikatu 19 liikerakennus' },
      { name: 'Outokummun sote- ja pelastusasema' },
      { name: 'KKR-Steel hitsaamo, Ylämylly' },
      { name: 'Greenfox, Ylämylly' },
      { name: 'Jotwire laajennus' },
    ],
  },
  {
    id: 'asunto',
    sector: 'liike',
    label: 'Asunto-osakeyhtiöt',
    items: [
      { name: 'As. Oy Jns Virtaus' },
      { name: 'As. Oy Jns Siltavahti' },
      { name: 'As. Oy Jns Viitta' },
      { name: 'As. Oy Jns Martta' },
      { name: 'As. Oy Penttiläntorni / Tähdenloiste' },
      { name: 'As. Oy Torikatu 19' },
    ],
  },
]

export const referenceCount = referenceGroups.reduce((n, g) => n + g.items.length, 0)

export const groupsOf = (sector: SectorId) => referenceGroups.filter((g) => g.sector === sector)

export const countOf = (sector: SectorId) => groupsOf(sector).reduce((n, g) => n + g.items.length, 0)
