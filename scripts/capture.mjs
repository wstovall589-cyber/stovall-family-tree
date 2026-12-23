import { mkdir, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright'

const base = process.env.APP_URL ?? 'http://127.0.0.1:4173'
const out = '/opt/cursor/artifacts/stovall'
await mkdir(out, { recursive: true })

const browser = await chromium.launch({ args: ['--disable-dev-shm-usage'] })
const errors = []
const page = await browser.newPage({ viewport: { width: 1440, height: 920 }, deviceScaleFactor: 1 })
page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`))
page.on('console', (message) => {
  if (message.type() === 'error') {
    const text = message.text()
    if (/Failed to load resource|tile|ERR_/.test(text)) return
    errors.push(`console: ${text}`)
  }
})

async function shot(name) {
  await page.screenshot({ path: `${out}/${name}.png` })
}

await page.goto(`${base}/#tree`, { waitUntil: 'networkidle' })
await page.getByText('Fletcher Stovall III').waitFor()
await page.waitForTimeout(400)
await shot('01-tree-desktop')

await clickPerson(page, 'gen10-bartholomew-stovall')
await page.getByRole('heading', { name: 'Bartholomew Stovall' }).waitFor()
await page.waitForTimeout(350)
await shot('02-drawer-story')
await page.getByRole('tab', { name: 'Family' }).click()
await page.getByText('1 family path to Fletcher').waitFor()
await shot('03-drawer-family')
await page.getByRole('tab', { name: 'Sources' }).click()
await page.getByText('WikiTree — Bartholomew').first().waitFor()
await shot('04-drawer-sources')
await page.getByRole('tab', { name: 'Notes' }).click()
await page.locator('#family-note').fill('Ask Fletcher whether the Deep Creek land is still in the family stories.')
await page.waitForTimeout(100)
await shot('05-drawer-notes')

await page.getByRole('button', { name: 'Show in tree' }).click()
await page.keyboard.press('Escape')

await page.keyboard.press('Control+k')
await page.getByPlaceholder('People, places, events, records').waitFor()
await page.getByPlaceholder('People, places, events, records').fill('Arlington')
await page.getByRole('button', { name: /Arlington/ }).first().waitFor()
await shot('06-command-palette')
await page.keyboard.press('Escape')

await page.getByRole('button', { name: 'Artifacts' }).click()
await page.getByRole('heading', { name: 'The archive' }).waitFor()
await shot('07-artifacts')
await page.getByRole('button', { name: /Indenture for the Booth/ }).first().click()
await page.getByText('Archival reading card').waitFor()
await shot('08-artifact-viewer')
await page.getByRole('button', { name: 'Close record' }).click()

await page.getByRole('button', { name: 'Timeline' }).click()
await page.getByRole('heading', { name: 'Timeline' }).waitFor()
await page.getByText('The Booth sails for Jamestown').waitFor()
await shot('09-timeline')
await page.getByRole('button', { name: 'All events' }).click()
await page.getByText('Josiah Stovall Sr. is born').waitFor()
await shot('09b-timeline-events')

await page.getByRole('button', { name: 'Places' }).click()
await page.getByRole('button', { name: 'Hide routes' }).waitFor()
await page.waitForTimeout(1200)
await shot('10-places')
await page.locator('.pin').nth(0).click()
await page.getByText('Cranleigh & Albury').waitFor()
await shot('11-place-drawer')

await page.getByRole('button', { name: 'Summary' }).click()
await page.getByRole('heading', { name: 'The Stovall & Collett Family' }).waitFor()
await page.waitForTimeout(200)
await shot('12-summary')
await page.getByRole('button', { name: 'Open research frontiers' }).click()
await page.getByRole('heading', { name: 'Open research frontiers' }).waitFor()
await shot('13-frontiers')

await page.goto(`${base}/#tree`, { waitUntil: 'networkidle' })
await clickPerson(page, 'gen10-bartholomew-stovall')
await page.getByRole('tab', { name: 'Notes' }).click()
const saved = await page.locator('#family-note').inputValue()
if (!saved.includes('Deep Creek')) errors.push(`note did not persist: ${saved}`)

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 })
mobile.on('pageerror', (error) => errors.push(`mobile pageerror: ${error.message}`))
await mobile.goto(`${base}/#tree`, { waitUntil: 'networkidle' })
await mobile.getByLabel('Chart type').selectOption('list')
await mobile.getByText('William Fletcher Stovall Jr.').waitFor()
await mobile.screenshot({ path: `${out}/14-mobile-pedigree.png` })
await mobile.getByRole('button', { name: /Jamie Marie Collett/ }).click()
await mobile.getByRole('heading', { name: 'Jamie Marie Collett' }).waitFor()
await mobile.waitForTimeout(400)
await mobile.screenshot({ path: `${out}/15-mobile-drawer.png` })
await mobile.keyboard.press('Escape')
await mobile.waitForTimeout(400)
await mobile.getByRole('button', { name: 'Timeline' }).click()
await mobile.getByRole('heading', { name: 'Timeline' }).waitFor()
await mobile.screenshot({ path: `${out}/16-mobile-timeline.png` })
await mobile.getByRole('button', { name: 'Places' }).click()
await mobile.getByRole('button', { name: 'Hide routes' }).waitFor({ timeout: 10000 })
await mobile.waitForTimeout(1200)
await mobile.screenshot({ path: `${out}/17-mobile-places.png` })
await mobile.getByRole('button', { name: 'Summary' }).click()
await mobile.getByRole('heading', { name: 'The Stovall & Collett Family' }).waitFor()
await mobile.waitForTimeout(300)
await mobile.screenshot({ path: `${out}/18-mobile-summary.png` })

await writeFile(`${out}/console.json`, JSON.stringify({ errors }, null, 2))
await browser.close()

async function clickPerson(target, id) {
  const point = await target.evaluate((personId) => {
    const path = document.querySelector(`[data-open-id="${personId}"]`)
    if (!path || !('getTotalLength' in path)) return null
    const curve = path
    const spot = curve.getPointAtLength(curve.getTotalLength() / 2)
    const matrix = curve.getScreenCTM()
    if (!matrix) return null
    const projected = new DOMPoint(spot.x, spot.y).matrixTransform(matrix)
    return { x: projected.x, y: projected.y }
  }, id)
  if (!point) throw new Error(`no wedge for ${id}`)
  await target.mouse.click(point.x, point.y)
}
if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log('captured', out)
