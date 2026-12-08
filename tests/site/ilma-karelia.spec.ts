/**
 * Ilma-Karelia Oy – customer-specific browser tests: verified content, conversion paths,
 * the service selector, the hero frame, the quote form and demo safety.
 */
import { expect, test, type Page } from '@playwright/test'
import { ready, url } from '../starter/helpers'

const OLD_DOMAIN = /(^|\/\/)(www\.)?ilma-karelia\.fi|ik-test\.net\.ee/

async function open(page: Page, path: string) {
  await page.goto(url(path))
  await ready(page)
}

test.describe('content and contact paths', () => {
  test('home page states the offer, the area and the primary CTA', async ({ page }) => {
    await open(page, '/')
    await expect(page.locator('h1')).toContainText('Ilmanvaihto ja LVI')
    await expect(page.locator('h1')).toContainText('Pohjois-Karjalassa')
    const cta = page.locator('main a.btn', { hasText: 'Pyydä tarjous' }).first()
    await expect(cta).toBeVisible()
    await expect(cta).toHaveAttribute('href', /\/yhteystiedot#lomake$/)
  })

  test('verified phone numbers are click-to-call links', async ({ page }) => {
    await open(page, '/yhteystiedot')
    for (const tel of ['tel:+358505414938', 'tel:+358500724511', 'tel:+358103228060']) {
      await expect(page.locator(`main a[href="${tel}"]`).first()).toBeAttached()
    }
    await expect(page.locator('main a[href="mailto:petri.pitkanen@ilma-karelia.fi"]').first()).toBeAttached()
    await expect(page.locator('main')).toContainText('0772234-8')
    await expect(page.locator('main')).toContainText('003707722348')
  })

  test('no link, image or file points to the old website', async ({ page }) => {
    for (const path of ['/', '/palvelut', '/referenssit', '/yritys', '/yhteystiedot']) {
      await open(page, path)
      const refs = await page.evaluate(() =>
        [...document.querySelectorAll('[href],[src],[srcset]')].flatMap((el) => [el.getAttribute('href'), el.getAttribute('src'), el.getAttribute('srcset')]).filter(Boolean),
      )
      const bad = refs.filter((r) => OLD_DOMAIN.test(String(r)) && !String(r).startsWith('mailto:'))
      expect(bad, path).toEqual([])
    }
  })

  test('reference page lists every reference and filters by building type', async ({ page }) => {
    await open(page, '/referenssit')
    await expect(page.getByText('Näytetään 69 / 69 kohdetta')).toBeVisible()
    await page.getByRole('button', { name: /^Julkiset rakennukset/ }).click()
    await expect(page.getByText('Näytetään 16 / 69 kohdetta')).toBeVisible()
    await expect(page.getByText('Joensuun kaupungintalon saneeraus')).toBeVisible()
    await expect(page.getByText('John Deere laajennukset 2021–2022')).toHaveCount(0)
    await page.getByRole('button', { name: /^Kaikki/ }).click()
    await page.getByLabel('Hae kohdetta nimellä').fill('päiväkoti')
    await expect(page.getByText('Näytetään 3 / 69 kohdetta')).toBeVisible()
  })

  test('sector page CTA preselects the building type in the quote form', async ({ page }) => {
    await open(page, '/palvelut/teollisuus')
    await page.locator('main a.btn', { hasText: 'Pyydä tarjous' }).first().click()
    await expect(page).toHaveURL(/\/yhteystiedot\?kohde=teollisuus#lomake$/)
    await ready(page)
    await expect(page.locator('select[name="kohde"]')).toHaveValue('teollisuus')
  })
})

test.describe('contact page', () => {
  test('the quote form is the first content after the page heading', async ({ page }) => {
    await open(page, '/yhteystiedot')
    const order = await page.evaluate(() => [...document.querySelectorAll('main > *')].map((el) => (el.id || el.tagName).toLowerCase()))
    expect(order[0]).toBe('sivun-otsikko')
    expect(order[1]).toBe('lomake')
    await expect(page.locator('#lomake form[data-form="tarjouspyynto"]')).toBeAttached()
  })

  test('validation keeps input and the demo never sends anything', async ({ page }) => {
    await open(page, '/yhteystiedot')
    // Record every request made after the page has loaded: the demo form must not send anything.
    const origin = new URL(page.url()).origin
    const sent: string[] = []
    page.on('request', (r) => {
      if (r.method() !== 'GET' || new URL(r.url()).origin !== origin) sent.push(`${r.method()} ${r.url()}`)
    })
    const form = page.locator('form[data-form="tarjouspyynto"]')
    await form.locator('[name="name"]').fill('Testi Henkilö')
    await form.getByRole('button', { name: 'Lähetä tarjouspyyntö' }).click()
    await expect(form.locator('[data-error-summary]')).toBeVisible()
    await expect(form.locator('[name="name"]')).toHaveValue('Testi Henkilö')

    await form.locator('[name="kohde"]').selectOption('julkinen')
    await form.locator('[name="tyo"]').selectOption('saneeraus')
    await form.locator('[name="kuvaus"]').fill('Koulun ilmanvaihdon saneeraus, noin 2000 m².')
    await form.locator('[name="email"]').fill('testi@example.com')
    await page.waitForTimeout(1200)
    await form.getByRole('button', { name: 'Lähetä tarjouspyyntö' }).click()
    await expect(form.locator('[data-form-status]')).toContainText('Demoversio – viestiä ei lähetetty.')
    expect(sent).toEqual([])
  })
})

test.describe('service selector', () => {
  const below = (page: Page) => page.locator('#palvelut').evaluate((el) => Math.round(el.nextElementSibling!.getBoundingClientRect().top + window.scrollY))

  test('keeps the same height for every service (click and keyboard)', async ({ page }) => {
    await open(page, '/palvelut')
    const tabs = page.getByRole('tab')
    const count = await tabs.count()
    expect(count).toBe(5)
    const start = await below(page)
    for (let i = 0; i < count; i++) {
      await tabs.nth(i).click()
      await expect(tabs.nth(i)).toHaveAttribute('aria-selected', 'true')
      expect(await below(page)).toBe(start)
    }
    await tabs.nth(0).click()
    await page.keyboard.press('ArrowDown')
    await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true')
    await expect(tabs.nth(1)).toBeFocused()
    await page.keyboard.press('End')
    await expect(tabs.nth(4)).toHaveAttribute('aria-selected', 'true')
    expect(await below(page)).toBe(start)
  })

  test('mouse hover previews without selecting and leaving restores the selection', async ({ page, isMobile }) => {
    test.skip(isMobile, 'hover preview is mouse-only')
    await open(page, '/palvelut')
    const tabs = page.getByRole('tab')
    const start = await below(page)
    await tabs.nth(2).hover()
    await expect(page.locator('#panel-ilmanvaihto')).toBeVisible()
    await expect(tabs.nth(2)).toHaveAttribute('aria-selected', 'false')
    await expect(tabs.nth(2)).toHaveAttribute('data-preview', '')
    expect(await below(page)).toBe(start)
    // moving into the panel keeps the preview
    await page.locator('#panel-ilmanvaihto h3').hover()
    await expect(page.locator('#panel-ilmanvaihto')).toBeVisible()
    // leaving the selector restores the selected service
    await page.mouse.move(5, 5)
    await expect(page.locator('#panel-uudiskohteet')).toBeVisible()
    await expect(page.locator('#panel-ilmanvaihto')).toBeHidden()
  })

  test('?palvelu= preselects a service after hydration', async ({ page }) => {
    await open(page, '/palvelut?palvelu=huollot')
    await expect(page.getByRole('tab', { name: /Huollot ja korjaukset/ })).toHaveAttribute('aria-selected', 'true')
  })
})

test.describe('hero brand frame', () => {
  const sizes = [
    [1920, 1080],
    [1536, 864],
    [1366, 768],
    [1280, 720],
    [1024, 768],
    [390, 844],
    [360, 740],
  ] as const

  for (const [w, h] of sizes) {
    test(`arrow, duct line and photo stay inside the hero at ${w}×${h}`, async ({ browser }) => {
      const page = await browser.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce' })
      await open(page, '/')
      const m = await page.evaluate(() => {
        const sec = document.querySelector('.hero-head')!.closest('section')!.getBoundingClientRect()
        const head = document.querySelector('.hero-head')!.getBoundingClientRect()
        const term = document.querySelector('.hero-term')!.getBoundingClientRect()
        const photo = document.querySelector('.hero-photo')!.getBoundingClientRect()
        const bar = document.querySelector('.callbar')
        const limit = bar && getComputedStyle(bar).display !== 'none' ? bar.getBoundingClientRect().top : innerHeight
        const h1 = document.querySelector('h1')!.getBoundingClientRect()
        const overlapsText = !(head.right <= h1.left || head.left >= h1.right || head.bottom <= h1.top || head.top >= h1.bottom)
        return {
          headTop: head.top - sec.top,
          headLeft: head.left - sec.left,
          termRight: sec.right - term.right,
          photoBottom: photo.bottom,
          limit,
          overlapsText,
        }
      })
      expect(m.headTop).toBeGreaterThanOrEqual(12)
      expect(m.headLeft).toBeGreaterThanOrEqual(12)
      expect(m.termRight).toBeGreaterThanOrEqual(12)
      expect(m.overlapsText).toBe(false)
      expect(m.photoBottom).toBeLessThanOrEqual(m.limit)
      await page.close()
    })
  }
})
