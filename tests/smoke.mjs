import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { preview } from 'vite'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const server = await preview({
  base: '/zitra-portfolio/',
  build: { outDir: process.argv.includes('--pages') ? 'docs' : 'dist' },
  preview: { host: '127.0.0.1', port: 4195, open: false },
})
const url = server.resolvedUrls.local[0]
assert.equal(new URL(url).pathname, '/zitra-portfolio/')
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' })
const errors = []

async function audit(page) {
  const violations = await page.evaluate(async () => {
    const { violations } = await window.axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
    })
    return violations.map(v => [v.id, v.nodes.map(n => [n.target, n.failureSummary])])
  })
  assert.deepEqual(violations, [])
}

async function check(width, height) {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' })
  page.on('pageerror', e => errors.push(e.message))
  page.on('console', e => { if (e.type() === 'error') errors.push(e.location().url + ' ' + e.text()) })
  page.on('response', r => { if (r.status() >= 400) errors.push(r.url()) })
  page.setDefaultTimeout(4000)
  await page.goto(url)
  await page.waitForSelector('h1')
  const lang = () => page.locator('html').getAttribute('lang')
  const nav = page.locator('#nav')
  const menu = page.locator('.hamburger')
  const mobile = width < 960
  const cards = page.locator('.project')
  assert.equal(await lang(), 'en')
  assert.equal(await menu.isVisible(), mobile)
  assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), 'auto')
  for (const language of ['en', 'fr']) {
    await page.locator('.languages button[lang=' + language + ']').click()
    assert.equal(await lang(), language)
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true)
    assert.match(await page.title(), /^Zitra Portfolio/)
    assert.equal(await page.locator('h1').textContent(), 'Zitra')
    assert.equal(await cards.count(), 3)
    assert.equal(await page.locator('.gallery .demo, .gallery .proof, .filters button').count(), 0)
    assert.equal(await page.locator('.project img[alt]').count(), 3)
    assert.equal(await cards.first().locator('strong').textContent(), language === 'en' ? 'Abyssal Gaze' : 'Regard abyssal')
    await page.evaluate(async () => {
      await document.fonts.ready
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    })
    assert.ok(await page.evaluate(() => [...document.querySelectorAll('.display-frame > span, .wordmark > .a, .foreword, .manifesto')].every(node => {
      const rect = node.getBoundingClientRect()
      return rect.width > 0 && rect.left >= 0 && rect.right <= innerWidth && rect.height > 0
    })))
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0)
  }
  await page.reload()
  await page.waitForSelector('h1')
  assert.equal(await lang(), 'fr')
  assert.match(await page.title(), /Développeur/)
  if (width === 390 || width === 1440) {
    await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') })
    await audit(page)
  }
  if (mobile) {
    await menu.click()
    assert.ok(await nav.isVisible())
    await page.keyboard.press('Escape')
    await nav.waitFor({ state: 'hidden' })
    assert.ok(await menu.evaluate(b => b === document.activeElement))
  }
  for (const id of ['about', 'projects', 'contact', 'home']) {
    if (mobile) await menu.click()
    await nav.locator('a[href="#' + id + '"]').click()
    if (mobile) await nav.waitFor({ state: 'hidden' })
    await page.waitForFunction(id => document.querySelector('#nav [aria-current]')?.hash === '#' + id, id)
    const top = await page.locator('#' + id).evaluate(el => el.getBoundingClientRect().top)
    assert.ok(top >= (await page.locator('header').boundingBox()).height - 1, id + ' hidden')
    if (id === 'about') {
      await page.locator('#experience summary').click()
      assert.equal(await page.locator('#experience[open]').count(), 1)
      await page.locator('#experience summary').click()
      await page.locator('.profile-notes a').click()
      assert.equal(new URL(page.url()).hash, '#skills')
      assert.equal(await page.locator('.disciplines > li').count(), 6)
    }
  }
  await page.locator('.primary').click()
  assert.equal(new URL(page.url()).hash, '#projects')
  for (let i = 0; i < await cards.count(); i++) {
    const card = cards.nth(i)
    await card.scrollIntoViewIfNeeded()
    const preview = card.locator('img')
    await preview.evaluate(img => img.decode())
    assert.equal(await preview.evaluate(img => img.naturalWidth), 1000)
    await card.click()
    await page.waitForSelector('dialog[open]')
    assert.equal(await page.locator('dialog h3').textContent(), await card.locator('strong').textContent())
    const full = page.locator('dialog img')
    await full.evaluate(img => img.decode())
    assert.equal(await full.evaluate(img => img.naturalWidth), 2000)
    assert.equal(await full.getAttribute('src'), (await preview.getAttribute('src')).replace('.webp', '.png'))
    assert.equal(await full.getAttribute('alt'), await preview.getAttribute('alt'))
    if (i === 0) {
      await page.keyboard.press('ArrowLeft')
      assert.equal(await page.locator('dialog h3').textContent(), await cards.last().locator('strong').textContent())
      await page.getByRole('button', { name: 'Projet suivant' }).click()
      assert.equal(await page.locator('dialog h3').textContent(), await card.locator('strong').textContent())
    }
    if (width === 390 && i === 1) await audit(page)
    if (i % 2) await page.keyboard.press('Escape')
    else await page.locator('dialog .close').click()
    await page.locator('dialog').waitFor({ state: 'detached' })
    assert.ok(await card.evaluate(el => el === document.activeElement), 'dialog focus')
  }
  await page.locator('.colophon .secondary').click()
  assert.equal(new URL(page.url()).hash, '#contact')
  const contacts = page.locator('#contact .socials')
  assert.equal(await contacts.locator('li').count(), 3)
  assert.equal(await contacts.locator('a').first().getAttribute('href'), 'mailto:support@ro-assets.com')
  assert.equal(await contacts.locator('a').last().getAttribute('href'), 'https://github.com/zzxedev')
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: async text => { window.copiedText = text } },
    })
  })
  await contacts.getByRole('button', { name: 'Copier le pseudo Discord' }).click()
  await contacts.getByText('Copié', { exact: true }).waitFor()
  assert.equal(await page.evaluate(() => window.copiedText), 'zitradev')
  await page.locator('.top').click()
  assert.equal(new URL(page.url()).hash, '#home')
  await page.locator('.languages button').first().click()
  assert.equal(await lang(), 'en')
  if (width === 1440) {
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    await page.locator('.primary').click()
    await page.waitForFunction(() => Math.abs(document.querySelector('#projects').getBoundingClientRect().top -
      document.querySelector('header').offsetHeight) < 2)
    await page.waitForSelector('#projects.revealed')
    assert.ok(await page.locator('#nav a[href="#projects"][aria-current]').count())
  }
  await page.close()
  console.log('OK', width, height)
}

try {
  for (const [w,h] of [[1440,900],[390,844],[320,640],[768,1024],[960,740],[1280,720],[1920,1080],[844,390],[430,932]]) await check(w,h)
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
  await server.close()
}
