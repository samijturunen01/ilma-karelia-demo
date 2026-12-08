/**
 * Site-specific settings for the contact form backend (Code.js) – Ilma-Karelia Oy quote request.
 * Nothing secret here: TURNSTILE_SECRET and TO_EMAIL live only in the Apps Script project's
 * Script properties. apps-script/site-sync.test.ts fails if these fields drift from
 * forms.tarjouspyynto in src/forms.ts.
 */
var SITE = {
  /** Frontend form this backend serves (src/forms.ts). */
  formId: 'tarjouspyynto',
  name: 'Ilma-Karelia Oy',
  senderName: 'Ilma-Karelia – tarjouspyyntölomake',
  subjectPrefix: 'Uusi tarjouspyyntö verkkosivuilta',
  /** Turnstile action. Must match site.config.ts → forms.captchaAction. */
  captchaAction: 'tarjouspyynto',
  /**
   * Hostnames a Turnstile token may come from (subdomains included). Keep identical to the
   * Turnstile widget's domains. Add the production domain before going live.
   */
  allowedHostnames: ['localhost'],
  /** Accent colour of the long-text blocks in the notification email (logo blue). */
  accentColor: '#0361B5',
  fields: [
    {
      key: 'kohde',
      label: 'Rakennustyyppi',
      required: true,
      max: 200,
      options: {
        teollisuus: 'Teollisuus- tai tuotantotila',
        julkinen: 'Julkinen rakennus',
        liike: 'Liike- tai toimitila',
        asunto: 'Asunto-osakeyhtiö',
        muu: 'Muu kohde',
      },
    },
    {
      key: 'tyo',
      label: 'Työn laatu',
      required: true,
      max: 200,
      options: {
        uudiskohde: 'Uudiskohteen LVI-urakka',
        saneeraus: 'Saneeraus tai peruskorjaus',
        'ilmanvaihdon-parannus': 'Ilmanvaihdon parannus',
        'muutostyo-laajennus': 'Muutostyö tai laajennus',
        'huolto-korjaus': 'Huolto tai korjaus',
        muu: 'Jokin muu / en ole varma',
      },
    },
    { key: 'paikkakunta', label: 'Kohteen paikkakunta', max: 80 },
    { key: 'aikataulu', label: 'Toivottu aikataulu', max: 120 },
    { key: 'kuvaus', label: 'Kuvaus työstä', required: true, min: 10, max: 3000, type: 'long' },
    { key: 'nimi', label: 'Nimi', required: true, min: 2, max: 80 },
    { key: 'yritys', label: 'Yritys tai organisaatio', max: 100 },
    { key: 'sahkoposti', label: 'Sähköposti', required: true, max: 120, type: 'email' },
    { key: 'puhelin', label: 'Puhelinnumero', max: 30, type: 'phone' },
  ],
}
