// Export each .page in brand-kit.html as a 1600x1000 PNG.
// Usage: node scripts/export-brand-kit.mjs
// Requires: npm i -D playwright && npx playwright install chromium

import { chromium } from 'playwright'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import { mkdirSync } from 'node:fs'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')
const fileUrl = 'file://' + resolve(root, 'brand-kit.html')
const outDir = resolve(root, 'brand-kit-png')
mkdirSync(outDir, { recursive: true })

const titles = [
  '01-cover', '02-manifiesto', '03-logotipo', '04-paleta',
  '05-tipografia', '06-voz-tono', '07-mensajes', '08-producto',
  '09-pilares', '10-social', '11-contacto',
]

const browser = await chromium.launch()
const ctx = await browser.newContext({
  viewport: { width: 1600, height: 1000 },
  deviceScaleFactor: 2, // retina
})
const page = await ctx.newPage()
await page.goto(fileUrl, { waitUntil: 'networkidle' })
await page.waitForLoadState('networkidle')
await page.evaluate(() => document.fonts.ready)

const pages = await page.$$('.page')
if (pages.length !== titles.length) {
  console.warn(`Expected ${titles.length} pages, found ${pages.length}`)
}

for (let i = 0; i < pages.length; i++) {
  const name = titles[i] ?? `page-${String(i + 1).padStart(2, '0')}`
  const out = resolve(outDir, `${name}.png`)
  await pages[i].screenshot({ path: out, omitBackground: false })
  console.log(`✓ ${name}.png`)
}

await browser.close()
console.log(`\nDone → ${outDir}`)
