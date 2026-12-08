import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Check, Plus } from 'lucide-react'
import { PhoneLink } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { ClosingCta, PageHeader, QuoteLink, SectionTitle } from '../components/ui'
import { primaryContact, sectors } from '../data/company'
import { countOf, groupsOf, type SectorId } from '../data/references'

interface SectorCopy {
  eyebrow: string
  title: string
  lead: string
  works: readonly string[]
  photo: 'iv-konehuone' | 'iv-asennus' | 'teraskanava'
  photoAlt: string
  faq: { q: string; a: string }
}

/** Copy per building type – every statement comes from the company's own site or reference list. */
const copy: Record<SectorId, SectorCopy> = {
  teollisuus: {
    eyebrow: 'Teollisuus ja tuotantotilat',
    title: 'Teollisuuden ja tuotantotilojen LVI-työt',
    lead: 'Voimalaitokset, puhdastilat, elintarviketuotanto ja teollisuuden laajennukset. Teemme teollisuusrakennusten ja tuotantotilojen LVI-asennukset, ilmanvaihdon parannukset, muutostyöt, laajennukset, peruskorjaukset ja saneeraukset.',
    works: [
      'LVI-asennukset uusiin teollisuusrakennuksiin',
      'Ilmanvaihdon parannukset ja uusimiset',
      'Laajennusten ja tuotantotilamuutosten LVI-työt',
      'Puhdastilojen LVI-työt',
      'Peruskorjaukset ja saneeraukset',
      'Purunpoistojärjestelmä (Meritaidon viittatehdas)',
    ],
    photo: 'iv-konehuone',
    photoAlt: 'Ilmanvaihdon konehuone, jossa pystykanavat ja kanavaosat',
    faq: {
      q: 'Millaisia teollisuuskohteita olette toteuttaneet?',
      a: 'Referensseissämme on muun muassa John Deeren laajennukset vuosina 2021–2022, PKS:n Kuurnan, Puhoksen, Puntarikosken ja Saarion voimalaitokset, Thermo Fisherin ja Medisizen puhdastilat sekä HK-Scanin ilmanvaihdon uusiminen Outokummussa.',
    },
  },
  julkiset: {
    eyebrow: 'Julkiset rakennukset',
    title: 'Julkisten rakennusten LVI-urakat',
    lead: 'Koulut, virastot, seurakuntakeskukset, liikuntatilat sekä päivä- ja hoivakodit. Palveluihimme kuuluvat julkisten rakennusten LVI-asennukset, muutostyöt, laajennukset, peruskorjaukset ja saneeraukset.',
    works: [
      'LVI-asennukset uudiskohteisiin',
      'Muutostyöt ja laajennukset',
      'Peruskorjausten ja saneerausten LVI-työt',
      'Ilmanvaihdon parannukset',
      'Päivä- ja hoivakotien LVI-työt',
    ],
    photo: 'iv-asennus',
    photoAlt: 'Ilmanvaihdon konehuone asennusvaiheessa: kanavia, putkia ja ilmanvaihtokoneita',
    faq: {
      q: 'Teettekö julkisten rakennusten peruskorjauksia?',
      a: 'Kyllä. Esimerkkejä ovat Joensuun kaupungintalon saneeraus, Itä-Suomen lääninhallituksen peruskorjaus ja Kanervalan päiväkodin peruskorjaus. Uudiskohteista esimerkiksi Liperin uusi yläkoulu Ylämyllyllä.',
    },
  },
  liike: {
    eyebrow: 'Liike-, toimi- ja asuinrakennukset',
    title: 'Liike-, toimi- ja asuinrakennusten LVI-työt',
    lead: 'Kauppakeskukset, hotellit, myymälät, toimitilat ja asunto-osakeyhtiöt. Toteutamme liikerakennusten LVI-asennukset, ilmanvaihdon parannukset, muutostyöt, laajennukset, peruskorjaukset ja saneeraukset.',
    works: [
      'Liike- ja toimitilojen LVI-asennukset',
      'Kauppakeskusten peruskorjaukset ja laajennukset',
      'Ilmanvaihdon parannukset',
      'Asunto-osakeyhtiöiden LVI-työt',
      'Huollot ja korjaukset',
    ],
    photo: 'teraskanava',
    photoAlt: 'Teräksinen ilmanvaihtokanavan kotelo lähikuvassa',
    faq: {
      q: 'Teettekö töitä asunto-osakeyhtiöille?',
      a: 'Kyllä. Referensseissämme on esimerkiksi As. Oy Jns Virtaus, As. Oy Jns Siltavahti, As. Oy Jns Viitta, As. Oy Jns Martta, As. Oy Penttiläntorni / Tähdenloiste ja As. Oy Torikatu 19.',
    },
  },
}

const sharedFaq = [
  {
    q: 'Millä alueella toimitte?',
    a: 'Toimimme Joensuusta käsin koko Pohjois-Karjalan alueella. Referensseissämme on kohteita myös esimerkiksi Kuopiossa, Tuusniemellä ja Imatralla, joten kysy rohkeasti myös muualta.',
  },
  {
    q: 'Teettekö myös pienempiä töitä?',
    a: 'Kyllä. Palvelemme niin isompia kuin pienempiä kohteita – urakoista yksittäisiin korjaus- ja muutostöihin.',
  },
  {
    q: 'Miten saan tarjouksen?',
    a: `Jätä tarjouspyyntö lomakkeella tai soita projektipäällikkö Petri Pitkäselle numeroon ${primaryContact.phone}. Kerro kohde, työn laatu ja toivottu aikataulu. Piirustukset ja urakka-asiakirjat voi lähettää sähköpostilla osoitteeseen ${primaryContact.email}.`,
  },
]

export function SectorPage({ sector }: { sector: SectorId }) {
  const c = copy[sector]
  const meta = sectors.find((s) => s.id === sector)!
  const groups = groupsOf(sector)
  const others = sectors.filter((s) => s.id !== sector)
  const faq = [c.faq, ...sharedFaq]

  return (
    <>
      <PageHeader
        eyebrow={c.eyebrow}
        title={c.title}
        lead={<p>{c.lead}</p>}
        aside={
          <figure className="relative hidden aspect-[4/3] w-[min(30rem,38vw)] overflow-hidden bg-navy-2 lg:block" data-reveal="lift">
            <ResponsiveImage name={c.photo} alt={c.photoAlt} fill sizes="min(30rem, 38vw)" imgClassName="h-full w-full object-cover" />
          </figure>
        }
      >
        <QuoteLink location={`sector_${sector}_header`} kohde={meta.kind} />
        <PhoneLink phone={primaryContact.phone} location={`sector_${sector}_header`} className="link nowrap text-lg">
          Soita {primaryContact.phone}
        </PhoneLink>
      </PageHeader>

      <section aria-labelledby="works-title" className="pb-16 md:pb-24">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <SectionTitle id="works-title" eyebrow="Tyypillisiä töitä" title="Mitä kohteeseen teemme" />
          <ul className="grid gap-x-8 sm:grid-cols-2" data-reveal="stagger">
            {c.works.map((w, i) => (
              <li key={w} style={{ '--i': i } as CSSProperties} className="flex items-start gap-3 border-t border-line py-4 text-lg">
                <Check size={20} strokeWidth={3} className="mt-1 flex-none text-blue" aria-hidden="true" />
                {w}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="sector-refs-title" className="on-dark bg-navy py-16 text-white md:py-24">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionTitle id="sector-refs-title" eyebrow="Referenssit" title={`${countOf(sector)} toteutettua kohdetta`} />
            <Link to="/referenssit" className="link text-lg">
              Kaikki referenssit
            </Link>
          </div>
          <div className="mt-12 grid gap-12 md:grid-cols-2">
            {groups.map((g) => (
              <div key={g.id}>
                <h3 className="text-sm font-bold tracking-[0.14em] text-air uppercase">{g.label}</h3>
                <ul className="schedule mt-4">
                  {g.items.map((r) => (
                    <li key={r.name} className="flex items-baseline justify-between gap-4 py-3">
                      <span className="font-semibold text-white">{r.name}</span>
                      {r.lvi && <span className="text-xs font-bold tracking-[0.12em] text-air">LVI</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="py-16 md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <div>
            <SectionTitle id="faq-title" eyebrow="Kysyttyä" title="Ennen tarjouspyyntöä" />
            <div className="mt-10">
              <p className="text-sm font-bold tracking-[0.14em] text-slate uppercase">Muut kohdetyypit</p>
              <ul className="mt-3 space-y-2">
                {others.map((o) => (
                  <li key={o.id}>
                    <Link to={o.path} className="group inline-flex min-h-11 items-center gap-2 text-lg font-bold text-ink hover:text-blue">
                      {o.label}
                      <ArrowRight size={18} className="text-blue transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="border-t-2 border-ink">
            {faq.map((f) => (
              <details key={f.q} className="group border-b border-line">
                <summary className="flex min-h-16 list-none items-center justify-between gap-6 py-4 text-lg font-bold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus size={22} className="flex-none text-blue transition-transform duration-300 group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="max-w-2xl pb-6 text-lg text-slate">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta location={`sector_${sector}_closing`} kohde={meta.kind} />
    </>
  )
}

export const IndustryPage = () => <SectorPage sector="teollisuus" />
export const PublicPage = () => <SectorPage sector="julkiset" />
export const CommercialPage = () => <SectorPage sector="liike" />
