import { Clock, MapPin, Navigation, Phone } from 'lucide-react'
import { ClickToLoadEmbed } from '../core/media/ClickToLoadEmbed'
import { ExternalLink, PhoneLink } from '../core/media/links'
import { track } from '../core/analytics'
import { QuoteForm } from '../components/QuoteForm'
import { ArrowMark, Eyebrow, PersonCard } from '../components/ui'
import { company, people, primaryContact } from '../data/company'

export default function Contact() {
  return (
    <>
      {/* Page heading */}
      <div id="sivun-otsikko" className="pt-10 pb-8 sm:pt-14">
        <div className="wrap">
          <div className="has-shaft relative pl-6 sm:pl-9">
            <span aria-hidden="true" className="absolute top-1 bottom-0 left-0 w-[6px] bg-blue sm:w-2" />
            <ArrowMark className="absolute -top-5 -left-[9px] w-6 text-blue sm:-left-2 sm:w-[30px]" />
            <Eyebrow>Yhteystiedot</Eyebrow>
            <h1 className="display mt-4 max-w-[18ch] text-[clamp(2.15rem,1.4rem+3.6vw,4.4rem)] text-navy">Pyydä tarjous tai soita</h1>
            <p className="lead mt-5 max-w-2xl">
              Mukavaa olla avuksi – kysy rohkeasti tarjousta! Kerro kohteesta lomakkeella tai soita suoraan projektipäällikkö Petri Pitkäselle.
            </p>
          </div>
        </div>
      </div>

      {/* Quote form: first content after the heading */}
      <section id="lomake" aria-labelledby="form-title" className="scroll-mt-[calc(var(--header-offset)+1rem)] pb-16 md:pb-20">
        <div className="wrap">
          <div className="bg-white p-6 sm:p-10 lg:p-14">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b-[10px] border-blue pb-6">
              <h2 id="form-title" className="display text-[clamp(1.7rem,1.3rem+1.6vw,2.6rem)]">
                Tarjouspyyntö
              </h2>
              <p className="text-slate">
                Mieluummin puhelimessa?{' '}
                <PhoneLink phone={primaryContact.phone} location="form_header" className="link nowrap">
                  {primaryContact.phone}
                </PhoneLink>
              </p>
            </div>
            <div className="mt-8 max-w-4xl">
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>

      {/* Contact channels */}
      <section aria-labelledby="people-title" className="pb-16 md:pb-20">
        <div className="wrap">
          <h2 id="people-title" className="display text-[clamp(1.7rem,1.3rem+1.6vw,2.6rem)]">
            Yhteyshenkilöt
          </h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {people.map((p) => (
              <li key={p.id}>
                <PersonCard person={p} location="contact_people" />
              </li>
            ))}
            <li>
              <article className="flex h-full flex-col gap-4 bg-navy p-6 text-white sm:p-7">
                <h3 className="heading text-xl">Toimisto</h3>
                <PhoneLink phone={company.office.phone} location="contact_office" className="group inline-flex min-h-11 items-center gap-3 text-lg font-bold">
                  <Phone size={18} className="text-air" aria-hidden="true" />
                  <span className="nowrap underline decoration-2 underline-offset-4 decoration-transparent group-hover:decoration-current">{company.office.phone}</span>
                </PhoneLink>
                <p className="flex items-start gap-3 text-[#c3d3e3]">
                  <Clock size={18} className="mt-1 flex-none text-air" aria-hidden="true" />
                  <span>
                    Avoinna klo <span className="nowrap">{company.office.hours}</span>
                    <span className="block text-sm">Pyhäpäivinä aukioloajat voivat poiketa.</span>
                  </span>
                </p>
              </article>
            </li>
          </ul>
        </div>
      </section>

      {/* Location and map */}
      <section aria-labelledby="map-title" className="on-dark bg-navy text-white">
        <div className="wrap grid gap-10 py-16 md:py-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <Eyebrow>Sijainti</Eyebrow>
            <h2 id="map-title" className="display mt-3 text-[clamp(1.7rem,1.3rem+1.6vw,2.6rem)]">
              Rahtikatu 13, Joensuu
            </h2>
            <address className="mt-6 space-y-1 text-lg not-italic text-[#dbe7f2]">
              <p className="flex items-start gap-3">
                <MapPin size={20} className="mt-1 flex-none text-air" aria-hidden="true" />
                <span>
                  {company.name}
                  <br />
                  {company.address.street}
                  <br />
                  {company.address.postalCode} {company.address.city}
                </span>
              </p>
            </address>
            <div className="mt-8 flex flex-wrap gap-4">
              <ExternalLink href={company.directionsUrl} className="btn btn-light" onClick={() => track('directions_click', { location: 'contact' })}>
                <Navigation size={18} aria-hidden="true" /> Katso reittiohjeet
              </ExternalLink>
              <ExternalLink href={company.mapsUrl} className="btn btn-ghost">
                Avaa Google Mapsissa
              </ExternalLink>
            </div>
          </div>
          <ClickToLoadEmbed
            title="Kartta: Ilma-Karelia Oy, Rahtikatu 13, Joensuu"
            src={company.mapEmbedUrl}
            buttonLabel="Näytä kartta"
            className="relative grid h-80 w-full place-items-center overflow-hidden bg-navy-2 sm:h-auto sm:aspect-[16/9]"
            frameClassName="absolute inset-0 h-full w-full border-0"
            buttonClassName="btn btn-light relative z-10"
          >
            <div aria-hidden="true" className="absolute inset-0 opacity-40 [background-image:linear-gradient(#1d3b5e_1px,transparent_1px),linear-gradient(90deg,#1d3b5e_1px,transparent_1px)] [background-size:40px_40px]" />
            <MapPin aria-hidden="true" size={56} className="absolute top-[30%] left-1/2 -translate-x-1/2 text-blue" />
            <p className="absolute right-5 bottom-5 left-5 text-center text-sm text-[#c3d3e3]">
              Kartta ladataan Google Mapsista vasta, kun avaat sen.
            </p>
          </ClickToLoadEmbed>
        </div>
      </section>

      {/* Billing details – kept apart from customer contact */}
      <section aria-labelledby="billing-title" className="py-16 md:py-20">
        <div className="wrap grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <Eyebrow>Laskutus</Eyebrow>
            <h2 id="billing-title" className="display mt-3 text-[clamp(1.7rem,1.3rem+1.6vw,2.6rem)]">
              Laskutustiedot
            </h2>
          </div>
          <dl className="grid gap-px bg-line sm:grid-cols-3">
            {[
              ['Y-tunnus', company.businessId],
              ['Verkkolaskuosoite', company.billing.eInvoice],
              ['Operaattoritunnus', company.billing.operator],
            ].map(([k, v]) => (
              <div key={k} className="bg-white p-6">
                <dt className="text-sm text-slate">{k}</dt>
                <dd className="mt-1 text-xl font-bold tabular-nums">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}
