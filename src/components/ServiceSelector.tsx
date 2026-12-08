import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent, type PointerEvent } from 'react'
import { useSearchParams } from 'react-router'
import { Check } from 'lucide-react'
import { track } from '../core/analytics'
import { services } from '../data/company'
import { QuoteLink } from './ui'

/**
 * Tab-style service selector (Prompt §9):
 *  - every panel sits in one grid cell, so the area keeps the height of the tallest panel;
 *  - mouse hover previews a service after a short intent delay without selecting it;
 *  - click, tap and keyboard (arrows, Home, End) select; leaving the selector restores the selection.
 */
const noopSubscribe = () => () => {}

export function ServiceSelector() {
  const [params] = useSearchParams()
  const [chosen, setSelected] = useState<string | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const tabs = useRef<Record<string, HTMLButtonElement | null>>({})

  // Preselection from the URL (?palvelu=…) – applied only after hydration so the prerendered HTML matches.
  const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false)
  const requested = params.get('palvelu')
  const fromUrl = hydrated && requested && services.some((s) => s.id === requested) ? requested : null
  const selected = chosen ?? fromUrl ?? services[0].id

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const shown = preview ?? selected

  function select(id: string, focus = false) {
    window.clearTimeout(timer.current)
    setPreview(null)
    setSelected(id)
    track('service_interest', { service: id })
    if (focus) tabs.current[id]?.focus()
  }

  function onHover(e: PointerEvent, id: string) {
    if (e.pointerType !== 'mouse') return
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setPreview(id), 100)
  }

  function onLeave(e: PointerEvent) {
    if (e.pointerType !== 'mouse') return
    window.clearTimeout(timer.current)
    setPreview(null)
  }

  function onKey(e: KeyboardEvent, index: number) {
    const last = services.length - 1
    const next = { ArrowDown: index + 1, ArrowRight: index + 1, ArrowUp: index - 1, ArrowLeft: index - 1, Home: 0, End: last }[e.key]
    if (next === undefined) return
    e.preventDefault()
    const i = next < 0 ? last : next > last ? 0 : next
    select(services[i].id, true)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-0" onPointerLeave={onLeave} data-service-selector="">
      <div role="tablist" aria-label="Palvelut" aria-orientation="vertical" className="flex flex-col border-t-2 border-ink">
        {services.map((s, i) => {
          const isSelected = s.id === selected
          const isPreview = preview === s.id && !isSelected
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabs.current[s.id] = el
              }}
              role="tab"
              type="button"
              id={`tab-${s.id}`}
              aria-selected={isSelected}
              aria-controls={`panel-${s.id}`}
              tabIndex={isSelected ? 0 : -1}
              data-preview={isPreview ? '' : undefined}
              onClick={() => select(s.id)}
              onKeyDown={(e) => onKey(e, i)}
              onPointerEnter={(e) => onHover(e, s.id)}
              className={`group relative flex min-h-[4.5rem] items-center gap-4 border-b border-line py-4 pr-4 pl-5 text-left transition-colors ${
                isSelected ? 'bg-navy text-white' : isPreview ? 'bg-mist text-blue' : 'bg-transparent text-ink hover:bg-mist'
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-y-0 left-0 w-[6px] transition-colors ${isSelected ? 'bg-blue' : isPreview ? 'bg-blue/60' : 'bg-transparent'}`}
              />
              <span className={`font-mono text-sm ${isSelected ? 'text-air' : 'text-slate'}`} aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="heading text-lg sm:text-xl">{s.title}</span>
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] bg-white" data-service-panels="">
        {services.map((s) => {
          const visible = s.id === shown
          return (
            <section
              key={s.id}
              id={`panel-${s.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${s.id}`}
              tabIndex={visible ? 0 : -1}
              inert={!visible}
              className={`flex flex-col p-6 [grid-area:1/1] sm:p-9 lg:p-11 ${visible ? 'visible' : 'invisible'}`}
            >
              <h3 className="display text-[clamp(1.6rem,1.2rem+1.4vw,2.35rem)] text-navy">{s.title}</h3>
              <p className="mt-2 font-semibold text-blue">{s.short}</p>
              <p className="mt-5 text-lg">{s.body}</p>
              <p className="mt-4 text-slate">
                <span className="font-semibold text-ink">Kenelle: </span>
                {s.forWhom}
              </p>
              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {s.includes.map((x) => (
                  <li key={x} className="flex items-start gap-2">
                    <Check size={18} strokeWidth={3} className="mt-1 flex-none text-blue" aria-hidden="true" />
                    {x}
                  </li>
                ))}
              </ul>
              {s.examples.length > 0 && (
                <div className="mt-7 border-t border-line pt-5">
                  <p className="text-xs font-bold tracking-[0.14em] text-slate uppercase">Esimerkkejä referensseistä</p>
                  <ul className="mt-2 space-y-1">
                    {s.examples.map((x) => (
                      <li key={x} className="font-semibold">
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="mt-auto pt-8">
                <QuoteLink location={`services_${s.id}`} tyo={s.workType} className="max-w-full">
                  Pyydä tarjous tästä työstä
                </QuoteLink>
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
