import type { CSSProperties } from 'react'
import { Check } from 'lucide-react'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { ArrowMark, ClosingCta, Eyebrow, PageHeader, PersonCard, QuoteLink, SectionTitle } from '../components/ui'
import { company, credentials, people } from '../data/company'
import { referenceCount } from '../data/references'

const timeline = [
  { year: '1989', title: 'Perustaminen Joensuussa', text: 'Pentti ja Matti Pitkänen perustavat Ilma-Karelia Oy:n.' },
  {
    year: 'Vuosikymmenet',
    title: 'Uudis- ja saneerauskohteet',
    text: 'LVI-urakoita julkisiin, liike- ja teollisuusrakennuksiin – voimalaitoksista päiväkoteihin.',
  },
  { year: '2021–2022', title: 'John Deeren laajennukset', text: 'Yksi referenssilistan uusimmista, vuosiluvulla merkityistä kohteista.' },
  { year: 'Nyt', title: 'Toinen sukupolvi', text: 'Toiminta jatkuu Pentin pojan, Petri Pitkäsen, johdolla.' },
]

const values = [
  { title: 'Sovitusti', text: 'Toteutamme hankkeet sovitussa aikataulussa ja asiakkaan toiveiden mukaisesti.' },
  { title: 'Laadusta tinkimättä', text: 'Ammattitaito ja huolellinen työ – kilpailukykyiseen hintaan.' },
  { title: 'Asiakasta kuunnellen', text: 'Ystävällinen ja luotettava palvelu niin isommissa kuin pienemmissäkin kohteissa.' },
]

export default function Company() {
  return (
    <>
      <PageHeader
        eyebrow="Yritys"
        title="Perheyritys LVI-alalla vuodesta 1989"
        lead={
          <p>
            Ilma-Karelia Oy on joensuulainen LVI-alan yritys, joka on erikoistunut julkisten, liike- ja teollisuuskohteiden LVI-töihin, kuten ilmanvaihdon
            parannuksiin ja energiatehokkaisiin saneerausratkaisuihin. Pitkä kokemus ja vahva perheen johto näkyvät asiantuntevana, luotettavana ja joustavana
            palveluna.
          </p>
        }
      >
        <QuoteLink location="company_header" />
      </PageHeader>

      <section aria-labelledby="story-title" className="pb-16 md:pb-24">
        <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <SectionTitle id="story-title" eyebrow="Tarina" title="Kahdesta perustajasta toiseen sukupolveen." />
            <ol className="relative mt-10 ml-3 border-l-[6px] border-blue pl-8" data-reveal="stagger">
              {timeline.map((t, i) => (
                <li key={t.year} style={{ '--i': i } as CSSProperties} className="relative pb-9 last:pb-0">
                  <span aria-hidden="true" className="absolute top-2 -left-[2.9rem] h-5 w-5 rounded-full border-[5px] border-blue bg-paper" />
                  <p className="display text-2xl text-blue">{t.year}</p>
                  <h3 className="heading mt-1 text-xl">{t.title}</h3>
                  <p className="mt-1 text-slate">{t.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <figure className="relative self-start lg:ml-auto lg:w-full lg:max-w-[25rem]">
            <div className="relative aspect-[4/5] overflow-hidden bg-navy-2 sm:aspect-[4/3] lg:aspect-[4/5]" data-reveal="wipe">
              <ResponsiveImage
                name="kierresauma"
                alt="Kierresaumattu ilmanvaihtokanava sisältä kuvattuna"
                fill
                sizes="(min-width: 1024px) 400px, calc(100vw - 2.5rem)"
                imgClassName="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 flex items-center gap-2 text-sm text-slate">
              <ArrowMark className="w-3 text-blue" /> Yhdessä kohti puhtaampaa ilmaa.
            </figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="values-title" className="on-dark bg-navy py-16 text-white md:py-24">
        <div className="wrap">
          <SectionTitle id="values-title" eyebrow="Toimintatapa" title="Näin teemme työtä" />
          <ul className="mt-12 grid gap-10 md:grid-cols-3" data-reveal="stagger">
            {values.map((v, i) => (
              <li key={v.title} style={{ '--i': i } as CSSProperties} className="border-t-2 border-blue pt-5">
                <h3 className="display text-3xl">{v.title}</h3>
                <p className="mt-3 text-lg text-[#c3d3e3]">{v.text}</p>
              </li>
            ))}
          </ul>
          <dl className="mt-16 grid gap-8 border-t border-[#1d3b5e] pt-10 sm:grid-cols-3">
            <div>
              <dt className="text-[#c3d3e3]">Perustettu</dt>
              <dd className="display text-5xl text-white">{company.founded}</dd>
            </div>
            <div>
              <dt className="text-[#c3d3e3]">Nimettyjä referenssikohteita</dt>
              <dd className="display text-5xl text-white">{referenceCount}</dd>
            </div>
            <div>
              <dt className="text-[#c3d3e3]">Kotipaikka</dt>
              <dd className="display text-5xl text-white">Joensuu</dd>
            </div>
          </dl>
        </div>
      </section>

      <section aria-labelledby="people-title" className="py-16 md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <SectionTitle
            id="people-title"
            eyebrow="Ihmiset"
            title="Tunnet tekijät nimeltä."
            intro={<p>Tarjouspyynnöt, urakat ja aikataulut hoitaa projektipäällikkö Petri Pitkänen. Yrityksen perustaja Pentti Pitkänen toimii toimitusjohtajana.</p>}
          />
          <ul className="grid gap-4 sm:grid-cols-2">
            {people.map((p) => (
              <li key={p.id}>
                <PersonCard person={p} location="company_people" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="trust-title" className="bg-white py-16 md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div>
            <Eyebrow>Luotettavuus</Eyebrow>
            <h2 id="trust-title" className="display mt-3 text-[clamp(1.85rem,1.35rem+2.2vw,3.1rem)]">
              Turvallinen valinta tilaajalle
            </h2>
          </div>
          <ul className="grid gap-px bg-line sm:grid-cols-2">
            <li className="bg-white p-7">
              <p className="display text-5xl text-blue">AAA</p>
              <h3 className="heading mt-3 text-xl">{credentials.aaa.title}</h3>
              <p className="mt-2 text-slate">
                {credentials.aaa.detail}. Luottoluokitus kuvaa yrityksen taloudellista tilannetta ja luotettavuutta sopimuskumppanina.
              </p>
            </li>
            <li className="bg-white p-7">
              <Check size={44} strokeWidth={3} className="text-blue" aria-hidden="true" />
              <h3 className="heading mt-3 text-xl">{credentials.partner.title}</h3>
              <p className="mt-2 text-slate">
                Luotettava Kumppani -ohjelmasta tilaaja saa tilaajavastuulain mukaiset selvitykset yhdestä paikasta, mikä helpottaa aliurakoitsijan valintaa.
              </p>
            </li>
          </ul>
        </div>
      </section>

      <ClosingCta location="company_closing" />
    </>
  )
}
