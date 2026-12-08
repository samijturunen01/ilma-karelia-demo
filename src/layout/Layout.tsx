import { useRef } from 'react'
import { Link, Outlet } from 'react-router'
import { Menu, Phone, X } from 'lucide-react'
import { Main, SkipLink } from '../core/a11y/landmarks'
import { DemoNotice } from '../core/demo/DemoNotice'
import { ctaClick, EmailLink, ExternalLink, PhoneLink } from '../core/media/links'
import { PrivacyLink } from '../core/privacy/PrivacyNotice'
import { useMainNav } from '../core/routing/hooks'
import { HomeLink, NavItemLink } from '../core/routing/links'
import { useDisclosure } from '../core/routing/useDisclosure'
import { useStickyHeaderOffset } from '../core/routing/useStickyHeaderOffset'
import { asset } from '../core/runtime'
import { ArrowMark } from '../components/ui'
import { useReveal } from '../components/useReveal'
import { company, people, primaryContact, sectors } from '../data/company'

const desktopLink = ({ isActive }: { isActive: boolean }) =>
  `relative inline-flex min-h-11 items-center px-3 text-[0.98rem] font-semibold transition-colors hover:text-blue after:absolute after:inset-x-3 after:bottom-1 after:h-[3px] after:origin-left after:bg-blue after:transition-transform after:duration-300 ${
    isActive ? 'text-blue after:scale-x-100' : 'text-ink after:scale-x-0 hover:after:scale-x-100'
  }`

const mobileLink = ({ isActive }: { isActive: boolean }) =>
  `flex min-h-14 items-center justify-between border-b border-line py-3 text-2xl font-extrabold italic [font-stretch:108%] ${isActive ? 'text-blue' : 'text-ink'}`

export function Layout() {
  const header = useRef<HTMLElement>(null)
  useStickyHeaderOffset(header)
  useReveal()
  const nav = useMainNav()
  const menu = useDisclosure()

  return (
    <div className="flex min-h-screen flex-col">
      <SkipLink />
      <header ref={header} className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-md supports-[backdrop-filter]:bg-paper/85">
        <div className="wrap flex h-[76px] items-center justify-between gap-6">
          <HomeLink className="-ml-1 inline-flex min-h-11 items-center p-1">
            <img src={asset('brand/logo.svg')} alt="Ilma-Karelia Oy" width={214} height={40} className="h-8 w-auto sm:h-[38px]" />
          </HomeLink>

          <nav aria-label="Päävalikko" data-nav="main" className="hidden lg:block">
            <ul className="flex items-center">
              {nav.map((item) => (
                <li key={item.to}>
                  <NavItemLink item={item} className={desktopLink} />
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <PhoneLink
              phone={primaryContact.phone}
              location="header"
              className="hidden min-h-11 items-center gap-2 px-2 font-bold text-ink hover:text-blue xl:inline-flex"
            >
              <Phone size={17} className="text-blue" aria-hidden="true" />
              <span className="nowrap">{primaryContact.phone}</span>
            </PhoneLink>
            <Link to="/yhteystiedot#lomake" className="btn hidden !min-h-11 !px-5 !py-2 text-[0.95rem] md:inline-flex" onClick={ctaClick('header', 'pyyda_tarjous')}>
              Pyydä tarjous
            </Link>
            <button
              {...menu.buttonProps}
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 px-2 font-bold text-ink lg:hidden"
            >
              {menu.open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
              <span className="text-sm">{menu.open ? 'Sulje' : 'Valikko'}</span>
            </button>
          </div>
        </div>

        <nav {...menu.panelProps} aria-label="Mobiilivalikko" data-nav="mobile" className="max-h-[calc(100svh-76px)] overflow-y-auto border-t border-line bg-paper lg:hidden">
          <div className="wrap pt-2 pb-10">
            <ul>
              {nav.map((item) => (
                <li key={item.to}>
                  <NavItemLink item={item} className={mobileLink}>
                    {item.label}
                    <ArrowMark className="w-4 rotate-90 text-blue" />
                  </NavItemLink>
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <Link to="/yhteystiedot#lomake" className="btn" onClick={ctaClick('mobile_menu', 'pyyda_tarjous')}>
                Pyydä tarjous
              </Link>
              <PhoneLink phone={primaryContact.phone} location="mobile_menu" className="btn btn-ghost">
                <Phone size={18} aria-hidden="true" /> Soita {primaryContact.phone}
              </PhoneLink>
            </div>
          </div>
        </nav>
      </header>

      <Main className="flex-1 focus:outline-none">
        <Outlet />
      </Main>

      <Footer />

      {/* Phone call bar: one-hand access to the two main actions on small screens */}
      <div className="callbar fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-[#1d3b5e] bg-navy text-white md:hidden">
        <PhoneLink phone={primaryContact.phone} location="callbar" className="flex min-h-14 items-center justify-center gap-2 font-bold">
          <Phone size={18} className="text-air" aria-hidden="true" /> Soita
        </PhoneLink>
        <Link to="/yhteystiedot#lomake" className="flex min-h-14 items-center justify-center gap-2 bg-blue font-bold italic" onClick={ctaClick('callbar', 'pyyda_tarjous')}>
          Pyydä tarjous
        </Link>
      </div>
    </div>
  )
}

function Footer() {
  const nav = useMainNav()
  return (
    <footer className="on-dark bg-navy pb-20 text-[#c3d3e3] md:pb-0">
      <div className="wrap pt-16 pb-10">
        <div className="relative">
          <img src={asset('brand/logo-white.svg')} alt="Ilma-Karelia Oy" width={260} height={49} loading="lazy" className="h-10 w-auto sm:h-12" />
          <p className="mt-5 max-w-md text-lg text-white">Suunnittelut – asennukset – huollot – korjaukset. LVI-työt Pohjois-Karjalassa vuodesta 1989.</p>
        </div>
        <div className="mt-12 grid gap-10 border-t border-[#1d3b5e] pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="text-sm font-bold tracking-[0.14em] text-air uppercase">Yhteystiedot</h2>
            <address className="mt-4 space-y-1 not-italic">
              <p className="font-semibold text-white">{company.name}</p>
              <p>
                {company.address.street}, {company.address.postalCode} {company.address.city}
              </p>
              <p>
                Puhelin{' '}
                <PhoneLink phone={company.office.phone} location="footer" className="link nowrap">
                  {company.office.phone}
                </PhoneLink>
              </p>
              <p>Avoinna klo {company.office.hours}</p>
              <p>Y-tunnus {company.businessId}</p>
            </address>
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-[0.14em] text-air uppercase">Yhteyshenkilöt</h2>
            <ul className="mt-4 space-y-4">
              {people.map((p) => (
                <li key={p.id}>
                  <p className="font-semibold text-white">
                    {p.name}, <span className="font-normal text-[#c3d3e3]">{p.role.toLowerCase()}</span>
                  </p>
                  <PhoneLink phone={p.phone} location="footer" className="link nowrap">
                    {p.phone}
                  </PhoneLink>
                  <br />
                  <EmailLink email={p.email} location="footer" className="link break-all">
                    {p.email}
                  </EmailLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-[0.14em] text-air uppercase">Palvelut</h2>
            <ul className="mt-4 space-y-2">
              <li>
                <Link to="/palvelut" className="link">
                  Kaikki palvelut
                </Link>
              </li>
              {sectors.map((s) => (
                <li key={s.id}>
                  <Link to={s.path} className="link">
                    {s.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/referenssit" className="link">
                  Referenssit
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-[0.14em] text-air uppercase">Sivusto</h2>
            <ul className="mt-4 space-y-2">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="link">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <ExternalLink href={company.mapsUrl} className="link">
                  Google Maps
                </ExternalLink>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-[#1d3b5e]">
        <div className="wrap flex flex-col gap-3 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {company.name} · <PrivacyLink className="link" />
          </p>
          <p>
            <DemoNotice className="text-white">– Hades Designin luonnos Ilma-Karelia Oy:n uusiksi verkkosivuiksi, ei yrityksen virallinen sivusto.</DemoNotice>
          </p>
        </div>
      </div>
    </footer>
  )
}
