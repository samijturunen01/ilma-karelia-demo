import { useEffect, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Check, Phone } from 'lucide-react'
import { endIntro, hasIntro } from '../core/intro'
import { ctaClick, PhoneLink } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { ArrowMark, ButtonLink, ClosingCta, Eyebrow, QuoteLink, SectionTitle } from '../components/ui'
import { credentials, primaryContact, sectors, services } from '../data/company'
import { countOf, referenceCount } from '../data/references'

/** Highlighted references – names exactly as in the company's own list. */
const highlights = [
  { name: 'John Deere laajennukset 2021–2022', group: 'Teollisuus' },
  { name: 'PKS-Kuurnan Voimalaitos vaiheet 1 ja 2', group: 'Voimalaitos' },
  { name: 'Thermo Fisher puhdastila', group: 'Puhdastila' },
  { name: 'Joensuun kaupungintalon saneeraus', group: 'Julkinen' },
  { name: 'Liperin uusi yläkoulu, Ylämylly', group: 'Julkinen' },
  { name: 'Kauppakeskus Centrum, peruskorjaus ja laajennus', group: 'Liiketila' },
  { name: 'HK-Scan Finland Outokumpu, ilmanvaihdon uusiminen', group: 'Elintarvike' },
  { name: 'Kanervalan päiväkodin peruskorjaus', group: 'Päiväkoti' },
]

export default function Home() {
  // The signature moment is pure CSS (html.intro); end it once it has played.
  useEffect(() => {
    if (!hasIntro()) return
    const t = window.setTimeout(endIntro, 1600)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <>
      <Hero />
      <ReferenceSchedule />
      <SectorChooser />
      <Worksite />
      <QuoteChecklist />
      <ClosingCta location="home_closing" />
    </>
  )
}

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-paper">
      {/* faint drawing grid – the plan-sheet backdrop of an HVAC drawing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.55] [background-image:linear-gradient(var(--color-mist)_1px,transparent_1px),linear-gradient(90deg,var(--color-mist)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />
      <div className="wrap relative pt-7 pb-8 max-sm:!px-6 sm:pt-10 lg:pt-12 lg:pb-12">
        <div className="has-shaft relative pl-7 sm:pl-11">
          {/* The logo's arrow-"I": shaft + head, rising from the duct line below */}
          <span aria-hidden="true" className="hero-shaft absolute top-[30px] bottom-0 left-0 w-[9px] bg-blue sm:w-[11px]" />
          <ArrowMark className="hero-head absolute top-0 -left-[10.5px] w-[30px] text-blue sm:-left-[13px] sm:w-[37px]" />

          <div className="grid gap-6 pt-1 sm:gap-7 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,0.78fr)] lg:items-end lg:gap-10">
            <div className="pb-2">
              <Eyebrow>
                LVI-urakoitsija · Joensuu<span className="max-sm:hidden"> · vuodesta 1989</span>
              </Eyebrow>
              <h1 id="hero-title" className="display mt-4 text-[clamp(2rem,min(4.9vw,9.4svh),4.45rem)] text-navy">
                Ilmanvaihto ja LVI&#8209;urakat Pohjois-Karjalassa
              </h1>
              <p className="lead mt-4 max-w-[36rem] max-sm:text-[1rem] sm:mt-5">
                Suunnittelut, asennukset, huollot ja korjaukset julkisiin, liike- ja teollisuusrakennuksiin – uudiskohteista saneerauksiin.
                <span className="max-sm:hidden"> Joensuulainen perheyritys, joka tekee työt sovitussa ajassa ja laadusta tinkimättä.</span>
              </p>
              <div className="hero-ctas mt-6 grid grid-cols-2 gap-3 sm:mt-7 sm:flex sm:flex-wrap sm:items-center sm:gap-x-4">
                <QuoteLink location="hero" className="max-sm:!px-3 max-sm:text-[0.95rem]" />
                <ButtonLink to="/referenssit" location="hero" label="referenssit" className="max-sm:!px-3 max-sm:text-[0.95rem]">
                  Referenssit
                </ButtonLink>
              </div>
              <PhoneLink phone={primaryContact.phone} location="hero" className="group mt-6 hidden min-h-11 items-center gap-3 sm:inline-flex">
                <span className="grid h-10 w-10 place-items-center bg-mist text-blue">
                  <Phone size={18} aria-hidden="true" />
                </span>
                <span className="leading-tight">
                  <span className="nowrap block text-lg font-bold underline decoration-2 underline-offset-4 decoration-transparent group-hover:decoration-blue">
                    {primaryContact.phone}
                  </span>
                  <span className="text-sm text-slate">
                    {primaryContact.name}, {primaryContact.role.toLowerCase()}
                  </span>
                </span>
              </PhoneLink>
            </div>

            <figure className="relative">
              <div className="hero-photo relative aspect-[16/7.6] overflow-hidden bg-navy-2 sm:aspect-[16/9] lg:aspect-[4/4.1] lg:max-h-[min(31rem,62svh)] lg:w-full">
                <ResponsiveImage
                  name="konehuone"
                  alt="Ilmanvaihdon konehuone: rivi pystysuoria kierresaumakanavia ja taustalla ilmanvaihtokone"
                  priority
                  fill
                  sizes="(min-width: 1312px) 470px, (min-width: 1024px) 36vw, calc(100vw - 4.5rem)"
                  imgClassName="h-full w-full object-cover object-[50%_45%]"
                />
              </div>
            </figure>
          </div>
        </div>

        {/* The duct line: the logo's baseline bar, with the "Oy" terminal at its end */}
        <div aria-hidden="true" className="relative mt-[10px] flex items-center">
          <div className="hero-bar duct h-[9px] flex-1 rounded-none sm:h-[11px]" />
          <span className="hero-term ml-1.5 block h-[22px] w-[22px] flex-none rounded-full border-[5px] border-blue sm:h-[26px] sm:w-[26px] sm:border-[6px]" />
        </div>

        <dl className="mt-6 grid grid-cols-3 gap-4 text-sm sm:max-w-3xl sm:text-base">
          <div>
            <dt className="text-slate">Perustettu</dt>
            <dd className="display text-2xl text-navy sm:text-3xl">1989</dd>
          </div>
          <div>
            <dt className="text-slate">Referenssikohteita listalla</dt>
            <dd className="display text-2xl text-navy sm:text-3xl">{referenceCount}</dd>
          </div>
          <div>
            <dt className="text-slate">Kohteet</dt>
            <dd className="font-bold text-navy sm:text-lg">Uudis- ja saneerauskohteet</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

function ReferenceSchedule() {
  return (
    <section aria-labelledby="ref-title" className="bg-white py-16 md:py-24">
      <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionTitle
            id="ref-title"
            eyebrow="Mukana toteuttamassa"
            title="Voimalaitoksista päiväkoteihin."
            intro={
              <p>
                Olemme palvelleet asiakkaitamme niin uudis- kuin saneerauskohteissa jo vuodesta 1989. Referenssilistallamme on {referenceCount} nimettyä kohdetta
                teollisuudesta, julkisista rakennuksista ja liiketiloista.
              </p>
            }
          />
          <ButtonLink to="/referenssit" location="home_references" label="kaikki_referenssit" className="mt-8">
            Kaikki {referenceCount} kohdetta
          </ButtonLink>
        </div>
        <ol className="schedule border-b border-line" data-reveal="stagger">
          {highlights.map((r, i) => (
            <li key={r.name} style={{ '--i': i } as CSSProperties} className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-x-3 gap-y-1 py-4 sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:py-5">
              <span className="font-mono text-sm text-slate tabular-nums" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="heading text-lg sm:text-xl">{r.name}</span>
              <span className="col-start-2 text-xs font-bold tracking-[0.14em] text-blue uppercase sm:col-start-3">{r.group}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function SectorChooser() {
  return (
    <section aria-labelledby="sector-title" className="py-16 md:py-24">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
          <SectionTitle id="sector-title" eyebrow="Palvelut kohteen mukaan" title="Millaiseen rakennukseen työ tulee?" />
          <p className="lead lg:pb-2">
            Teemme lämpö-, vesi- ja ilmanvaihtotöitä julkisiin, liike- ja teollisuusrakennuksiin. Valitse kohdetyyppi, niin näet esimerkit vastaavista töistä.
          </p>
        </div>

        <ul className="mt-12 border-t-2 border-ink">
          {sectors.map((s, i) => (
            <li key={s.id} className="border-b border-line">
              <Link
                to={s.path}
                onClick={ctaClick('home_sectors', s.id)}
                className="group grid min-h-28 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-2 py-6 sm:grid-cols-[4.5rem_minmax(0,1fr)_minmax(0,0.9fr)_auto] md:py-8"
              >
                <span className="font-mono text-sm text-slate max-sm:hidden" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>
                  <span className="display block text-[clamp(1.55rem,1.1rem+1.6vw,2.5rem)] text-navy transition-colors group-hover:text-blue">{s.label}</span>
                  <span className="mt-1 block text-slate sm:hidden">{s.short}</span>
                </span>
                <span className="text-slate max-sm:hidden">
                  {s.short}
                  <span className="mt-1 block text-sm font-bold text-blue">{countOf(s.id)} referenssikohdetta</span>
                </span>
                <span className="relative grid h-14 w-14 place-items-center overflow-hidden bg-mist text-blue transition-colors group-hover:bg-blue group-hover:text-white sm:h-16 sm:w-16">
                  <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" size={24} aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-slate">
          <span className="font-semibold text-ink">Työt:</span>
          {services.map((s, i) => (
            <span key={s.id}>
              <Link to={`/palvelut?palvelu=${s.id}#palvelut`} className="link">
                {s.title}
              </Link>
              {i < services.length - 1 && <span aria-hidden="true"> · </span>}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

function Worksite() {
  const strengths = [
    {
      title: 'Sovitussa ajassa ja laadusta tinkimättä',
      text: 'Toteutamme projektit sovitussa aikataulussa ja ammattitaidolla – kilpailukykyiseen hintaan.',
    },
    {
      title: 'Myös vaativat tilat',
      text: 'Referensseissämme on voimalaitoksia, puhdastiloja, leipomoita ja elintarviketuotantoa.',
    },
    {
      title: 'Isommat ja pienemmät kohteet',
      text: 'Palvelemme niin isoissa urakoissa kuin pienemmissä korjaus- ja muutostöissä.',
    },
    {
      title: 'Asiakasta kuunnellen',
      text: 'Hankkeet toteutetaan sovitusti ja asiakkaan toiveiden mukaisesti – ystävällisesti ja luotettavasti.',
    },
  ]
  return (
    <section aria-labelledby="worksite-title" className="on-dark overflow-hidden bg-navy py-16 text-white md:py-24">
      <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
        <div className="relative grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] grid-rows-[auto_auto] gap-3 sm:gap-4">
          <figure className="relative col-span-2 aspect-[16/10] overflow-hidden bg-navy-2" data-reveal="wipe">
            <ResponsiveImage
              name="teraskanava"
              alt="Teräksinen ilmanvaihtokanavan kotelo lähikuvassa"
              fill
              sizes="(min-width: 1024px) 40vw, calc(100vw - 2.5rem)"
              imgClassName="h-full w-full object-cover"
            />
          </figure>
          <figure className="relative aspect-[4/3] overflow-hidden bg-navy-2" data-reveal="lift">
            <ResponsiveImage
              name="iv-konehuone"
              alt="Ilmanvaihdon konehuone, jossa pystykanavat ja kanavaosat"
              fill
              sizes="(min-width: 1024px) 24vw, 60vw"
              imgClassName="h-full w-full object-cover"
            />
          </figure>
          <figure className="relative aspect-[3/4] overflow-hidden bg-navy-2 sm:aspect-[4/5]" data-reveal="lift">
            <ResponsiveImage
              name="iv-moduulit"
              alt="Ilmanvaihtokoneen moduuleja, joissa siniset puhallinaukot"
              fill
              sizes="(min-width: 1024px) 15vw, 36vw"
              imgClassName="h-full w-full object-cover"
            />
          </figure>
        </div>

        <div className="lg:pt-6">
          <SectionTitle id="worksite-title" eyebrow="Miksi Ilma-Karelia" title="Vuosikymmenten kokemus lämmöstä, vedestä ja ilmanvaihdosta." />
          <ul className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2" data-reveal="stagger">
            {strengths.map((s, i) => (
              <li key={s.title} style={{ '--i': i } as CSSProperties} className="border-t-2 border-blue pt-4">
                <h3 className="heading text-xl text-white">{s.title}</h3>
                <p className="mt-2 text-[#c3d3e3]">{s.text}</p>
              </li>
            ))}
          </ul>
          <ButtonLink to="/yritys" location="home_why" label="yritys" className="mt-10">
            Tutustu yritykseen
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}

function QuoteChecklist() {
  const items = [
    'Kohde ja paikkakunta – millainen rakennus ja missä',
    'Työn laatu: uudiskohde, saneeraus, ilmanvaihdon parannus, muutostyö tai huolto',
    'Toivottu aikataulu tai urakan ajankohta',
    'Mahdolliset piirustukset ja urakka-asiakirjat – ne voi lähettää sähköpostilla',
  ]
  return (
    <section aria-labelledby="checklist-title" className="py-16 md:py-24">
      <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20">
        <div>
          <SectionTitle
            id="checklist-title"
            eyebrow="Tarjouspyyntö"
            title="Hyvä tarjouspyyntö kertoo neljä asiaa."
            intro={<p>Mitä tarkemmin kerrot kohteesta, sitä paremmin työ voidaan arvioida. Tarjouspyynnön voi jättää lomakkeella tai soittamalla – kumpikin käy.</p>}
          />
          <ol className="mt-10 space-y-0" data-reveal="stagger">
            {items.map((t, i) => (
              <li key={t} style={{ '--i': i } as CSSProperties} className="flex items-start gap-4 border-t border-line py-4">
                <span className="grid h-8 w-8 flex-none place-items-center bg-blue text-white">
                  <Check size={18} strokeWidth={3} aria-hidden="true" />
                </span>
                <span className="pt-0.5 text-lg">{t}</span>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <QuoteLink location="home_checklist" />
            <PhoneLink phone={primaryContact.phone} location="home_checklist" className="link nowrap text-lg">
              Soita {primaryContact.phone}
            </PhoneLink>
          </div>
        </div>

        <aside aria-label="Luotettavuus" className="self-start bg-white p-7 sm:p-9">
          <Eyebrow>Luotettava kumppani urakoihin</Eyebrow>
          <ul className="mt-6 space-y-6">
            <li className="flex gap-4">
              <span className="display grid h-14 w-16 flex-none place-items-center bg-blue text-xl text-white">AAA</span>
              <span>
                <span className="heading block text-lg">{credentials.aaa.title}</span>
                <span className="text-slate">{credentials.aaa.detail}</span>
              </span>
            </li>
            <li className="flex gap-4">
              <span className="grid h-14 w-16 flex-none place-items-center bg-mist text-blue">
                <Check size={26} strokeWidth={3} aria-hidden="true" />
              </span>
              <span>
                <span className="heading block text-lg">{credentials.partner.title}</span>
                <span className="text-slate">{credentials.partner.detail}</span>
              </span>
            </li>
            <li className="flex gap-4">
              <span className="display grid h-14 w-16 flex-none place-items-center bg-mist text-lg text-blue">1989</span>
              <span>
                <span className="heading block text-lg">Perheyritys Joensuusta</span>
                <span className="text-slate">Perustajina Pentti ja Matti Pitkänen</span>
              </span>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  )
}
