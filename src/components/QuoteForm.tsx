import { useEffect } from 'react'
import { useSearchParams } from 'react-router'
import { ArrowUp } from 'lucide-react'
import { ErrorSummary, FieldError, FormStatusMessage, Honeypot } from '../core/forms/components'
import type { FieldSpec } from '../core/forms/types'
import { useForm, type FormController } from '../core/forms/useForm'
import { EmailLink, PhoneLink } from '../core/media/links'
import { primaryContact } from '../data/company'
import { quoteForm } from '../forms'

const hints: Record<string, string> = {
  kuvaus: 'Esimerkiksi työn laajuus, rakennuksen koko tai nykyinen järjestelmä. Piirustukset voi lähettää sähköpostilla.',
  aikataulu: 'Esimerkiksi ”kevät 2027” tai ”heti kun mahdollista”.',
}

function Field({ form, field, className = '' }: { form: FormController; field: FieldSpec; className?: string }) {
  const id = form.ids[field.name]
  const hint = hints[field.name]
  const label = (
    <label htmlFor={id} className="field-label">
      {field.label}
      {field.required ? (
        <span className="text-blue" aria-hidden="true">
          {' '}
          *
        </span>
      ) : (
        <span className="font-normal text-slate"> (vapaaehtoinen)</span>
      )}
    </label>
  )
  const base = form.input(field.name)
  const describedBy = [hint ? `${id}-hint` : '', base['aria-describedby'] ?? ''].filter(Boolean).join(' ') || undefined
  const props = { ...base, 'aria-describedby': describedBy }
  return (
    <div className={className} data-field-wrap={field.name}>
      {label}
      {hint && (
        <p id={`${id}-hint`} className="-mt-0.5 mb-2 text-sm text-slate">
          {hint}
        </p>
      )}
      {field.type === 'textarea' ? (
        <textarea {...props} rows={6} className="field-control" />
      ) : field.type === 'select' ? (
        <select {...props} className="field-control">
          <option value="">Valitse…</option>
          {field.options?.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      ) : (
        <input {...props} className="field-control" />
      )}
      <FieldError form={form} name={field.name} className="mt-1.5 text-sm font-semibold text-[#b3261e]" />
    </div>
  )
}

export function QuoteForm() {
  const form = useForm(quoteForm)
  const [params] = useSearchParams()
  const kohde = params.get('kohde')
  const tyo = params.get('tyo')
  const { setValue } = form

  // Preselect from links such as /yhteystiedot?kohde=teollisuus#lomake (after hydration).
  useEffect(() => {
    const valid = (name: string, v: string | null) => v && quoteForm.fields.find((f) => f.name === name)?.options?.some((o) => o.value === v)
    if (valid('kohde', kohde)) setValue('kohde', kohde!)
    if (valid('tyo', tyo)) setValue('tyo', tyo!)
    // setValue is stable enough for this one-off preselection
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kohde, tyo])

  const f = (name: string) => quoteForm.fields.find((x) => x.name === name)!

  return (
    <form {...form.formProps} className="space-y-8" aria-labelledby="form-title">
      <ErrorSummary form={form} className="border-l-[6px] border-[#b3261e] bg-white p-5 text-[#7a1a14] [&_a]:font-semibold [&_a]:underline [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5" />
      <p className="text-sm text-slate">
        Tähdellä (<span className="text-blue">*</span>) merkityt kentät ovat pakollisia.
      </p>

      <fieldset className="space-y-5">
        <legend className="mb-4 flex items-center gap-3 text-sm font-bold tracking-[0.14em] text-blue uppercase">
          <span className="grid h-7 w-7 place-items-center bg-blue text-white">1</span> Kohde ja työ
        </legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field form={form} field={f('kohde')} />
          <Field form={form} field={f('tyo')} />
          <Field form={form} field={f('paikkakunta')} />
          <Field form={form} field={f('aikataulu')} />
        </div>
        <Field form={form} field={f('kuvaus')} />
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="mb-4 flex items-center gap-3 text-sm font-bold tracking-[0.14em] text-blue uppercase">
          <span className="grid h-7 w-7 place-items-center bg-blue text-white">2</span> Yhteystietosi
        </legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field form={form} field={f('nimi')} />
          <Field form={form} field={f('yritys')} />
          <Field form={form} field={f('sahkoposti')} />
          <Field form={form} field={f('puhelin')} />
        </div>
      </fieldset>

      <Honeypot form={form} />

      <div className="flex flex-col gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <button {...form.submitProps} className="btn disabled:opacity-60">
          {form.isSubmitting ? 'Lähetetään…' : 'Lähetä tarjouspyyntö'}
          <ArrowUp className="icon-up" size={18} strokeWidth={2.6} aria-hidden="true" />
        </button>
        <p className="max-w-sm text-sm text-slate">
          Jos lomake ei toimi, soita{' '}
          <PhoneLink phone={primaryContact.phone} location="form_note" className="link nowrap">
            {primaryContact.phone}
          </PhoneLink>{' '}
          tai lähetä sähköpostia{' '}
          <EmailLink email={primaryContact.email} location="form_note" className="link break-all">
            {primaryContact.email}
          </EmailLink>
          .
        </p>
      </div>
      <FormStatusMessage form={form} className="block border-l-[6px] border-blue bg-white p-5 font-semibold empty:hidden" />
    </form>
  )
}
