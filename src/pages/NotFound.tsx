import { Link } from 'react-router'
import { ArrowMark, ButtonLink, Eyebrow, QuoteLink } from '../components/ui'
import { sectors } from '../data/company'

export default function NotFound() {
  return (
    <section className="pt-12 pb-24 sm:pt-20">
      <div className="wrap">
        <div className="has-shaft relative pl-6 sm:pl-9">
          <span aria-hidden="true" className="absolute top-1 bottom-0 left-0 w-[6px] bg-blue sm:w-2" />
          <ArrowMark className="absolute -top-5 -left-[9px] w-6 text-blue sm:-left-2 sm:w-[30px]" />
          <Eyebrow>Virhe 404</Eyebrow>
          <h1 className="display mt-4 max-w-[16ch] text-[clamp(2.2rem,1.4rem+3.6vw,4.4rem)] text-navy">Tämä kanava ei vie minnekään.</h1>
          <p className="lead mt-5 max-w-2xl">Hakemaasi sivua ei löytynyt. Se on voinut siirtyä tai osoitteessa on kirjoitusvirhe. Näistä pääset eteenpäin:</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink to="/" location="404" label="etusivu" variant="primary">
              Etusivulle
            </ButtonLink>
            <QuoteLink location="404" variant="ghost" />
          </div>
        </div>
        <div aria-hidden="true" className="duct mt-8" />
        <ul className="mt-10 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-4">
          {[{ path: '/palvelut', label: 'Palvelut' }, ...sectors.map((s) => ({ path: s.path, label: s.label })), { path: '/referenssit', label: 'Referenssit' }, { path: '/yritys', label: 'Yritys' }].map((l) => (
            <li key={l.path}>
              <Link to={l.path} className="link inline-flex min-h-11 items-center text-lg">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
