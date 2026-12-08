import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { ctaClick } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { ServiceSelector } from '../components/ServiceSelector'
import { ClosingCta, PageHeader, QuoteLink, SectionTitle } from '../components/ui'
import { sectors, workPhases } from '../data/company'
import { countOf } from '../data/references'

export default function Services() {
  return (
    <>
      <PageHeader
        eyebrow="Palvelut"
        title="LVI-työt uudiskohteista saneerauksiin"
        lead={
          <p>
            Meillä on vuosikymmenten kokemus lämmön, veden ja ilmanvaihdon korjaus-, huolto- ja asennustöistä. Työkohteinamme ovat julkis-, liike- ja
            teollisuusrakennusten uudiskohteet ja saneerauskohteet Pohjois-Karjalassa.
          </p>
        }
        aside={
          <ul aria-label="Työvaiheet" className="flex flex-wrap gap-2 lg:max-w-[16rem] lg:flex-col lg:items-start">
            {workPhases.map((p) => (
              <li key={p} className="display bg-white px-3 py-1.5 text-lg text-blue">
                {p}
              </li>
            ))}
          </ul>
        }
      >
        <QuoteLink location="services_header" />
      </PageHeader>

      <section id="palvelut" aria-labelledby="services-title" className="pb-16 md:pb-24">
        <div className="wrap">
          <SectionTitle id="services-title" eyebrow="Mitä teemme" title="Valitse työ, niin näet mitä se sisältää." className="mb-10" />
          <ServiceSelector />
        </div>
      </section>

      <section aria-labelledby="sectors-title" className="bg-white py-16 md:py-24">
        <div className="wrap">
          <SectionTitle id="sectors-title" eyebrow="Kohteen mukaan" title="Palvelut rakennustyypeittäin" />
          <ul className="mt-12 grid gap-px bg-line md:grid-cols-3">
            {sectors.map((s, i) => {
              const photo = (['iv-konehuone', 'iv-asennus', 'teraskanava'] as const)[i]
              return (
                <li key={s.id} className="bg-white">
                  <Link to={s.path} className="group flex h-full flex-col" onClick={ctaClick('services_sectors', s.id)}>
                    <div className="relative aspect-[16/9] overflow-hidden bg-navy-2">
                      <ResponsiveImage
                        name={photo}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 30vw, calc(100vw - 2.5rem)"
                        imgClassName="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <h3 className="display text-2xl text-navy group-hover:text-blue">{s.label}</h3>
                      <p className="mt-3 text-slate">{s.short}</p>
                      <p className="mt-auto flex items-center justify-between pt-6 font-bold text-blue">
                        {countOf(s.id)} referenssikohdetta
                        <ArrowRight size={22} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </p>
                    </div>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <ClosingCta location="services_closing" />
    </>
  )
}
