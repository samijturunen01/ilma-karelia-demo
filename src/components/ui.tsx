import type { CSSProperties, ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowRight, ArrowUp, Mail, Phone } from 'lucide-react'
import { ctaClick, EmailLink, PhoneLink } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { people, primaryContact, type Person } from '../data/company'

/** The logo's up-arrow (the "I" of ILMA), used as a small mark. */
export function ArrowMark({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 24 30" className={className} style={style} aria-hidden="true" focusable="false">
      <path d="M12 0 24 12.5h-7.6V30H7.6V12.5H0Z" fill="currentColor" />
    </svg>
  )
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow ${className}`}>{children}</p>
}

/** Primary CTA: the quote request. `kohde` / `tyo` preselect the form. */
export function QuoteLink({
  location,
  kohde,
  tyo,
  children = 'Pyydä tarjous',
  variant = 'primary',
  className = '',
}: {
  location: string
  kohde?: string
  tyo?: string
  children?: ReactNode
  variant?: 'primary' | 'ghost' | 'light'
  className?: string
}) {
  const params = new URLSearchParams()
  if (kohde) params.set('kohde', kohde)
  if (tyo) params.set('tyo', tyo)
  const query = params.toString()
  const cls = variant === 'primary' ? 'btn' : variant === 'ghost' ? 'btn btn-ghost' : 'btn btn-light'
  return (
    <Link to={`/yhteystiedot${query ? `?${query}` : ''}#lomake`} className={`${cls} ${className}`} onClick={ctaClick(location, 'pyyda_tarjous')}>
      {children}
      <ArrowUp className="icon-up" size={18} strokeWidth={2.6} aria-hidden="true" />
    </Link>
  )
}

export function ButtonLink({
  to,
  children,
  location,
  label,
  variant = 'ghost',
  className = '',
}: {
  to: string
  children: ReactNode
  location: string
  label: string
  variant?: 'primary' | 'ghost' | 'light'
  className?: string
}) {
  const cls = variant === 'primary' ? 'btn' : variant === 'ghost' ? 'btn btn-ghost' : 'btn btn-light'
  return (
    <Link to={to} className={`${cls} ${className}`} onClick={ctaClick(location, label)}>
      {children}
      <ArrowRight className="icon-right" size={18} strokeWidth={2.4} aria-hidden="true" />
    </Link>
  )
}

/** Subpage header: eyebrow, H1, lead and the duct line under it (the logo's baseline). */
export function PageHeader({
  eyebrow,
  title,
  lead,
  children,
  aside,
}: {
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  children?: ReactNode
  aside?: ReactNode
}) {
  return (
    <div className="relative overflow-hidden pt-10 pb-12 sm:pt-14 md:pb-16" data-page-heading="">
      <div className="wrap relative">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="has-shaft relative pl-6 sm:pl-9">
            <span aria-hidden="true" className="absolute top-1 bottom-[-1.75rem] left-0 w-[6px] bg-blue sm:w-2" />
            <ArrowMark className="absolute -top-5 -left-[9px] w-6 text-blue sm:-left-2 sm:w-[30px]" />
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="display mt-4 max-w-[19ch] text-[clamp(2.15rem,1.4rem+3.6vw,4.4rem)] text-navy">{title}</h1>
            {lead && <div className="lead mt-6 max-w-2xl">{lead}</div>}
            {children && <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">{children}</div>}
          </div>
          {aside}
        </div>
        <div aria-hidden="true" className="duct mt-7 ml-0" data-reveal="draw" />
      </div>
    </div>
  )
}

export function SectionTitle({
  eyebrow,
  title,
  intro,
  className = '',
  id,
}: {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  className?: string
  id?: string
}) {
  return (
    <div className={className}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 id={id} className="display mt-3 text-[clamp(1.85rem,1.35rem+2.2vw,3.1rem)]" data-reveal="rise">
        {title}
      </h2>
      {intro && <div className="lead mt-5 max-w-2xl">{intro}</div>}
    </div>
  )
}

export function PersonCard({ person, location, dark = false }: { person: Person; location: string; dark?: boolean }) {
  return (
    <article className={`relative flex h-full flex-col gap-5 p-6 sm:p-7 ${dark ? 'bg-navy-2 text-white' : 'bg-white'}`}>
      <div className="flex items-center gap-4">
        {person.id === 'petri' ? (
          <div className="relative h-20 w-20 flex-none overflow-hidden bg-mist">
            <ResponsiveImage name="petri" alt="" sizes="80px" fill imgClassName="h-full w-full object-cover" />
          </div>
        ) : (
          <div aria-hidden="true" className={`grid h-20 w-20 flex-none place-items-center text-2xl font-extrabold italic ${dark ? 'bg-blue text-white' : 'bg-mist text-blue'}`}>
            {person.name
              .split(' ')
              .map((n) => n[0])
              .join('')}
          </div>
        )}
        <div>
          <h3 className="heading text-xl">{person.name}</h3>
          <p className={dark ? 'text-air' : 'font-semibold text-blue'}>{person.role}</p>
          <p className={`text-sm ${dark ? 'text-[#c3d3e3]' : 'text-slate'}`}>{person.note}</p>
        </div>
      </div>
      <ul className="mt-auto space-y-2">
        <li>
          <PhoneLink phone={person.phone} location={location} className={`group inline-flex min-h-11 items-center gap-3 text-lg font-bold ${dark ? 'text-white' : 'text-ink'}`}>
            <Phone size={18} className={dark ? 'text-air' : 'text-blue'} aria-hidden="true" />
            <span className="nowrap underline decoration-2 underline-offset-4 decoration-transparent group-hover:decoration-current">{person.phone}</span>
          </PhoneLink>
        </li>
        <li>
          <EmailLink email={person.email} location={location} className={`group inline-flex min-h-11 items-center gap-3 break-all ${dark ? 'text-[#dbe7f2]' : 'text-ink'}`}>
            <Mail size={18} className={`flex-none ${dark ? 'text-air' : 'text-blue'}`} aria-hidden="true" />
            <span className="underline decoration-2 underline-offset-4 decoration-transparent group-hover:decoration-current">{person.email}</span>
          </EmailLink>
        </li>
      </ul>
    </article>
  )
}

/** Closing call to action used at the end of most pages. Slogan from the company's own site. */
export function ClosingCta({
  location,
  title = 'Puhutaan ilmanvaihdosta.',
  text,
  kohde,
  tyo,
}: {
  location: string
  title?: ReactNode
  text?: ReactNode
  kohde?: string
  tyo?: string
}) {
  return (
    <section aria-labelledby={`cta-${location}`} className="on-dark relative overflow-hidden bg-navy text-white">
      <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-[42%] opacity-[0.18] md:block">
        <ResponsiveImage name="kierresauma" alt="" sizes="42vw" fill imgClassName="h-full w-full object-cover" />
      </div>
      <div className="wrap relative grid gap-12 py-16 md:py-24 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-end">
        <div className="has-shaft relative pl-6 sm:pl-9">
          <span aria-hidden="true" className="absolute top-2 bottom-0 left-0 w-[6px] bg-blue sm:w-2" />
          <ArrowMark className="absolute -top-4 -left-[9px] w-6 text-blue sm:-left-2 sm:w-[30px]" />
          <p className="eyebrow">Yhdessä kohti puhtaampaa ilmaa</p>
          <h2 id={`cta-${location}`} className="display mt-4 text-[clamp(2.1rem,1.4rem+3vw,4rem)]" data-reveal="rise">
            {title}
          </h2>
          <div className="lead mt-6 max-w-xl">
            {text ?? (
              <p>
                Kerro kohteesta, työn laajuudesta ja aikataulusta, niin {primaryContact.name.split(' ')[0]} laskee tarjouksen. Kysy rohkeasti –
                teemme niin isompia kuin pienempiäkin töitä.
              </p>
            )}
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-5">
            <QuoteLink location={location} kohde={kohde} tyo={tyo} variant="light" />
            <PhoneLink phone={primaryContact.phone} location={location} className="group inline-flex min-h-12 items-center gap-3 text-lg font-bold">
              <Phone size={20} className="text-air" aria-hidden="true" />
              <span>
                <span className="nowrap underline decoration-2 underline-offset-4 decoration-air/50 group-hover:decoration-air">{primaryContact.phone}</span>
                <span className="block text-sm font-normal text-[#c3d3e3]">{primaryContact.name}, {primaryContact.role.toLowerCase()}</span>
              </span>
            </PhoneLink>
          </div>
        </div>
        <ul className="grid gap-px bg-[#1d3b5e] sm:grid-cols-2 lg:grid-cols-1">
          {people.map((p) => (
            <li key={p.id}>
              <PersonCard person={p} location={`${location}_cta`} dark />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
