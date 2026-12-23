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
await page.getByText('18 Generations · 1475–2026 · 289 People', { exact: true }).waitFor()
await page.getByText('256 verified').waitFor()
await page.getByRole('button', { name: 'Dylan Thomas Stovall' }).waitFor()
await page.waitForTimeout(400)
await shot('01-tree-desktop')
await page.getByLabel('Generations shown').selectOption('18')
await page.getByText('Henne Jeltesz', { exact: true }).waitFor()
await page.waitForTimeout(300)
await shot('01e-fan-18')
await page.getByLabel('Generations shown').selectOption('13')

await page.getByRole('button', { name: 'Two sides' }).click()
await page.getByText('Dad’s side').waitFor()
for (const name of [
  'Dylan Thomas Stovall',
  'Marilyn Stovall FitzGerald',
  'James Fitzgerald',
  'Teagan Fitzgerald',
  'Joseph Vincent Maxwell',
  'Margaret Mary Maxwell',
  'Marilyn Maxwell Klein',
  'Robert Maxwell',
  'Roberta Ann Collett',
  'Jefferey Charles Collett',
  'Gregory Groff Collett',
  'John Askew Stovall Jr.',
  'Peter Simpson Stovall',
  'Christine Stovall Green',
  'Nancy Ann Stovall',
  'Tama Louise Collett',
  'Chrisanne Collett',
  'Leslie Wiggin Collett',
]) {
  await page.getByRole('button', { name: new RegExp(name) }).waitFor()
}
await page.waitForTimeout(300)
await shot('01b-two-sides')
await page.locator('[data-person-id="gen1-dylan-thomas-stovall"]').click()
await page.getByRole('heading', { name: 'Dylan Thomas Stovall' }).waitFor()
await page.waitForTimeout(250)
await shot('01b-dylan')
await page.keyboard.press('Escape')
await page.locator('[data-person-id="gen2-william-fletcher-stovall-jr"]').click()
await page.getByRole('heading', { name: 'William Fletcher Stovall Jr.' }).waitFor()
await page.waitForTimeout(300)
await shot('01c-two-sides-drawer')
await page.keyboard.press('Escape')
await page.getByRole('button', { name: 'All generations' }).click()
await page.waitForTimeout(200)
await shot('01d-two-sides-all')
await page.getByRole('button', { name: 'Fan chart' }).click()
await page.getByText('Fletcher Stovall III').waitFor()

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

await page.keyboard.press('Control+k')
await page.getByPlaceholder('People, places, events, records').fill('KG12-F64')
await page.getByRole('button', { name: /John McWhorter\s+Paternal 5th/ }).click()
await page.getByRole('link', { name: 'FamilySearch KG12-F64' }).waitFor()
await page.waitForTimeout(300)
await shot('02b-mcwhorter')
await page.getByRole('tab', { name: 'Family' }).click()
await page.getByText(/Siblings ·/).waitFor()
await shot('02c-mcwhorter-family')
await page.keyboard.press('Escape')

await page.getByRole('button', { name: 'Artifacts' }).click()
await page.getByRole('heading', { name: 'The archive' }).waitFor()
await page.getByText('A Third Revolutionary War Patriot').waitFor()
await page.getByRole('button', { name: /Breaking the 1500 Barrier/ }).waitFor()
await page.getByRole('button', { name: /Before 1500 in Friesland/ }).waitFor()
await page.getByRole('button', { name: /John Speed/ }).waitFor()
await page.getByRole('button', { name: /Four Revolutionary War Patriots/ }).waitFor()
await page.getByRole('button', { name: /Ink & Signatures/ }).waitFor()
await page.getByRole('button', { name: /\$756,200 Handover/ }).waitFor()
await page.getByRole('button', { name: /Colonial Virginia Land Patents/ }).waitFor()
await page.getByRole('button', { name: /Amsterdam & Frisian Primary Registers/ }).waitFor()
await page.getByRole('button', { name: /1636 Virginia Land Patent/ }).waitFor()
const mediaCount = await page.locator('img[src^="/archive/media/"]').count()
if (mediaCount !== 18) errors.push(`expected 18 archive images, found ${mediaCount}`)
const storyCount = await page.locator('section', { has: page.getByRole('heading', { name: 'Stories', exact: true }) }).locator('button').count()
const articleCount = await page.locator('section', { has: page.getByRole('heading', { name: 'Saved articles', exact: true }) }).locator('button').count()
if (storyCount !== 22) errors.push(`expected 22 stories, found ${storyCount}`)
if (articleCount !== 14) errors.push(`expected 14 articles, found ${articleCount}`)
await page.getByRole('heading', { name: 'Printable Christmas posters' }).waitFor()
await page.getByRole('link', { name: /Christmas ancestor chart/ }).waitFor()
const posterThumbs = await page.locator('img[src^="/posters/"]').count()
if (posterThumbs !== 4) errors.push(`expected 4 poster previews, found ${posterThumbs}`)
await shot('07a-media-grid')
await page.getByText('A Third Revolutionary War Patriot').scrollIntoViewIfNeeded()
await page.waitForTimeout(200)
await shot('07-artifacts')
await page.getByRole('button', { name: /Old St Peter/ }).click()
await page.getByText('Wikimedia Commons contributor').first().waitFor()
await shot('07b-archive-photo')
await page.getByRole('button', { name: 'Close record' }).click()
await page.getByRole('button', { name: /1651 New Netherland/ }).click()
await page.getByText('Green Bos').waitFor()
await shot('07c-archive-story')
await page.getByRole('button', { name: 'Close record' }).click()
await page.locator('button').filter({ has: page.locator('span.font-serif', { hasText: 'Mary "Polly" Hicks Stovall' }) }).click()
await page.getByText('Mississippi Territory').waitFor()
await shot('07d-archive-article')
await page.getByRole('button', { name: 'Close record' }).click()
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
const pinCount = await page.locator('.pin').count()
if (pinCount !== 38) errors.push(`expected 38 pins, found ${pinCount}`)
await shot('10-places')
await page.locator('[data-stop="1"]').click()
await page.getByRole('heading', { name: /^Cranleigh & Albury, Surrey/ }).waitFor()
await shot('11-place-drawer')
await page.locator('[data-stop="17"]').click()
await page.getByRole('heading', { name: /Lutkewierum, Nijland, Kollum & Eagum/ }).waitFor()
await shot('11b-friesland')
await page.locator('[data-stop="35"]').click()
await page.getByRole('heading', { name: /Lutkewierum, Nijland & Kollum, Friesland/ }).waitFor()
await page.locator('[data-stop="36"]').click()
await page.getByRole('heading', { name: /Blackheath Hundred/ }).waitFor()
await shot('11c-medieval-surrey')

await page.getByRole('button', { name: 'Summary' }).click()
await page.getByRole('heading', { name: 'The Stovall & Collett Family' }).waitFor()
await page.waitForTimeout(200)
await shot('12-summary')
const gedHref = await page.locator('a[download="stovall-family.ged"]').first().getAttribute('href')
if (gedHref !== '/stovall-family.ged') errors.push(`gedcom href ${gedHref}`)
const ged = await page.request.get(`${base}/stovall-family.ged`)
const gedText = await ged.text()
const indiCount = gedText.split('\n').filter((line) => /^0 @.+@ INDI/.test(line)).length
if (!ged.ok() || !gedText.includes('0 HEAD') || !gedText.includes('William Fletcher Stovall') || indiCount !== 289) {
  errors.push(`gedcom file missing or indi ${indiCount}`)
}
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
await mobile.getByRole('button', { name: 'Pedigree list' }).click()
await mobile.getByText('William Fletcher Stovall Jr.').waitFor()
const overflow = await mobile.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)
if (overflow) errors.push('mobile page overflows horizontally')
await mobile.screenshot({ path: `${out}/14-mobile-pedigree.png` })
await mobile.getByRole('button', { name: 'Two sides' }).click()
await mobile.getByText('Dad’s side').waitFor()
await mobile.waitForTimeout(300)
await mobile.screenshot({ path: `${out}/14b-mobile-two-sides.png` })
await mobile.getByRole('button', { name: 'Pedigree list' }).click()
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
const { copyFile } = await import('node:fs/promises')
await copyFile(`${out}/01-tree-desktop.png`, '/opt/cursor/artifacts/stovall_fan_291.png')
await copyFile(`${out}/01e-fan-18.png`, '/opt/cursor/artifacts/stovall_fan_18_291.png')
await copyFile(`${out}/07a-media-grid.png`, '/opt/cursor/artifacts/stovall_media_18.png')
await copyFile(`${out}/01b-two-sides.png`, '/opt/cursor/artifacts/stovall-two-sides-close-family.png')
await copyFile(`${out}/07-artifacts.png`, '/opt/cursor/artifacts/stovall_archive_12_media.png')
await copyFile(`${out}/01b-dylan.png`, '/opt/cursor/artifacts/stovall-dylan-drawer.png')
await copyFile(`${out}/02b-mcwhorter.png`, '/opt/cursor/artifacts/stovall-mcwhorter-familysearch.png')
await copyFile(`${out}/10-places.png`, '/opt/cursor/artifacts/stovall-places-38.png')
await copyFile(`${out}/07-artifacts.png`, '/opt/cursor/artifacts/stovall-stories.png')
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
