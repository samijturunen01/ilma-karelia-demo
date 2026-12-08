/**
 * PROJECT FORM REGISTRY – Ilma-Karelia Oy. One form: the quote request (tarjouspyyntö).
 * apps-script/Site.js mirrors it (apps-script/site-sync.test.ts).
 *
 * Fields follow docs/CONVERSION_STRATEGY.md: the building type and the kind of work let the
 * project manager price the job; only name, email and a short description are required.
 */
import type { FormSpec } from './core/forms/types'

export const buildingTypes = [
  { value: 'teollisuus', label: 'Teollisuus- tai tuotantotila' },
  { value: 'julkinen', label: 'Julkinen rakennus' },
  { value: 'liike', label: 'Liike- tai toimitila' },
  { value: 'asunto', label: 'Asunto-osakeyhtiö' },
  { value: 'muu', label: 'Muu kohde' },
] as const

export const workTypes = [
  { value: 'uudiskohde', label: 'Uudiskohteen LVI-urakka' },
  { value: 'saneeraus', label: 'Saneeraus tai peruskorjaus' },
  { value: 'ilmanvaihdon-parannus', label: 'Ilmanvaihdon parannus' },
  { value: 'muutostyo-laajennus', label: 'Muutostyö tai laajennus' },
  { value: 'huolto-korjaus', label: 'Huolto tai korjaus' },
  { value: 'muu', label: 'Jokin muu / en ole varma' },
] as const

export const quoteForm: FormSpec = {
  id: 'tarjouspyynto',
  fields: [
    { name: 'kohde', label: 'Rakennustyyppi', type: 'select', required: true, options: buildingTypes },
    { name: 'tyo', label: 'Työn laatu', type: 'select', required: true, options: workTypes },
    { name: 'paikkakunta', label: 'Kohteen paikkakunta', type: 'text', maxLength: 80, autoComplete: 'address-level2' },
    { name: 'aikataulu', label: 'Toivottu aikataulu', type: 'text', maxLength: 120 },
    {
      name: 'kuvaus',
      label: 'Kuvaus työstä',
      type: 'textarea',
      required: true,
      minLength: 10,
      maxLength: 3000,
      messages: { required: 'Kerro lyhyesti, millaisesta työstä on kyse.' },
    },
    { name: 'nimi', label: 'Nimi', type: 'text', required: true, minLength: 2, maxLength: 80, autoComplete: 'name' },
    { name: 'yritys', label: 'Yritys tai organisaatio', type: 'text', maxLength: 100, autoComplete: 'organization' },
    { name: 'sahkoposti', label: 'Sähköposti', type: 'email', required: true, maxLength: 120, autoComplete: 'email' },
    { name: 'puhelin', label: 'Puhelinnumero', type: 'tel', maxLength: 30, autoComplete: 'tel' },
  ],
}

export const forms: Record<string, FormSpec> = {
  tarjouspyynto: quoteForm,
}
