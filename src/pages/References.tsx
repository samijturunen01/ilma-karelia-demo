import { useId, useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { ClosingCta, PageHeader, QuoteLink } from '../components/ui'
import { sectors } from '../data/company'
import { countOf, referenceCount, referenceGroups, type SectorId } from '../data/references'

type Filter = 'all' | SectorId

const shortLabel: Record<SectorId, string> = { teollisuus: 'Teollisuus', julkiset: 'Julkiset rakennukset', liike: 'Liike- ja asuinrakennukset' }

const normalize = (s: string) => s.toLocaleLowerCase('fi').normalize('NFD').replace(/[̀-ͯ]/g, '')

export default function References() {
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')
  const searchId = useId()

  const visible = useMemo(() => {
    const q = normalize(query.trim())
    return referenceGroups
      .filter((g) => filter === 'all' || g.sector === filter)
      .map((g) => ({ ...g, items: g.items.filter((r) => !q || normalize(r.name).includes(q) || normalize(g.label).includes(q)) }))
      .filter((g) => g.items.length > 0)
  }, [filter, query])

  const shown = visible.reduce((n, g) => n + g.items.length, 0)

  const filters: { id: Filter; label: string; count: number }[] = [
    { id: 'all', label: 'Kaikki', count: referenceCount },
    ...sectors.map((s) => ({ id: s.id, label: shortLabel[s.id], count: countOf(s.id) })),
  ]

  return (
    <>
      <PageHeader
        eyebrow="Referenssit"
        title="Toteutettuja kohteita vuodesta 1989"
        lead={
          <p>
            Olemme olleet mukana toteuttamassa {referenceCount} nimettyä kohdetta voimalaitoksista ja puhdastiloista kouluihin, kauppakeskuksiin ja
            asunto-osakeyhtiöihin. Vuosikymmenten kokemus uudis- ja saneerauskohteista näkyy jokaisessa työssä.
          </p>
        }
      >
        <QuoteLink location="references_header" />
      </PageHeader>

      <section aria-labelledby="ref-list-title" className="pb-16 md:pb-24">
        <div className="wrap">
          <h2 id="ref-list-title" className="sr-only">
            Referenssilista
          </h2>
          <div className="sticky top-[var(--header-offset)] z-20 -mx-5 border-b border-line bg-paper/95 px-5 py-4 backdrop-blur sm:mx-0 sm:px-0">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div role="group" aria-label="Suodata rakennustyypin mukaan" className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]">
                {filters.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={filter === f.id}
                    onClick={() => setFilter(f.id)}
                    className={`inline-flex min-h-11 flex-none items-center gap-2 border-2 px-4 font-semibold whitespace-nowrap transition-colors ${
                      filter === f.id ? 'border-navy bg-navy text-white' : 'border-line bg-white text-ink hover:border-blue hover:text-blue'
                    }`}
                  >
                    {f.label}
                    <span className={`text-sm tabular-nums ${filter === f.id ? 'text-air' : 'text-slate'}`}>{f.count}</span>
                  </button>
                ))}
              </div>
              <div className="relative lg:w-80">
                <label htmlFor={searchId} className="sr-only">
                  Hae kohdetta nimellä
                </label>
                <Search size={18} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate" aria-hidden="true" />
                <input
                  id={searchId}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Hae kohdetta, esim. päiväkoti"
                  className="field-control !min-h-11 pl-10"
                />
              </div>
            </div>
            <p className="mt-3 text-sm text-slate" aria-live="polite">
              Näytetään {shown} / {referenceCount} kohdetta
            </p>
          </div>

          {visible.length === 0 ? (
            <p className="py-16 text-lg">
              Haulla ei löytynyt kohteita. Kokeile toista hakusanaa tai{' '}
              <button type="button" className="link" onClick={() => (setQuery(''), setFilter('all'))}>
                näytä kaikki kohteet
              </button>
              .
            </p>
          ) : (
            <div className="mt-10 columns-1 gap-12 md:columns-2 xl:columns-3">
              {visible.map((g) => (
                <section key={g.id} aria-labelledby={`g-${g.id}`} className="mb-12 break-inside-avoid">
                  <h3 id={`g-${g.id}`} className="flex items-baseline justify-between gap-4 border-b-2 border-blue pb-2">
                    <span className="heading text-xl text-navy">{g.label}</span>
                    <span className="text-sm text-slate tabular-nums">{g.items.length}</span>
                  </h3>
                  <ul className="schedule">
                    {g.items.map((r) => (
                      <li key={r.name} className="flex items-baseline justify-between gap-4 py-2.5">
                        <span>{r.name}</span>
                        {r.lvi && (
                          <span className="flex-none text-xs font-bold tracking-[0.12em] text-blue" title="Merkitty yrityksen referenssilistaan LVI-kohteeksi">
                            LVI
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}
          <p className="mt-4 max-w-2xl text-sm text-slate">Merkintä LVI on yrityksen omasta referenssilistasta. Lista ei ole täydellinen luettelo kaikista toteutetuista töistä.</p>
        </div>
      </section>

      <ClosingCta
        location="references_closing"
        title="Seuraava kohde voi olla sinun."
        text={<p>Kerro hankkeestasi – uudiskohde, saneeraus tai laajennus – niin aloitetaan suunnittelu.</p>}
      />
    </>
  )
}
