import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'

const baseline = process.argv.includes('--baseline')
const output = 'test-results/release20'
await mkdir(output, { recursive: true })
const browser = await chromium.launch({ channel: 'chrome' })
let release
const gate = new Promise(resolve => { release = resolve })
try {
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 } })
  page.setDefaultTimeout(60000)
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  let requests = 0
  await page.route('https://fonts.googleapis.com/**', async route => {
    const id = ++requests
    await gate
    await route.fulfill({ contentType: 'text/css', body: ':root { --sheet-' + id + ': ready }' })
  })
  // Replay the original blocking markup against the same local build.
  if (baseline) await page.route('http://127.0.0.1:4173/', async route => {
    const response = await route.fetch()
    const body = (await response.text()).replaceAll('rel="preload" as="style" data-font-style', 'rel="stylesheet"')
    await route.fulfill({ response, body })
  })
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'commit' })
  const courses = page.locator('a[href="/courses"]:visible').first()
  const ready = await courses.waitFor({ timeout: 15000 }).then(() => true, () => false)
  console.log({ requests, interactiveCandidate: ready, paints: await page.evaluate(() => performance.getEntriesByType('paint').map(e => [e.name, e.startTime])) })
  if (ready) await page.screenshot({ path: output + '/fonts-after.png' })
  if (ready) {
    await courses.click({ timeout: 15000, noWaitAfter: true })
    await page.waitForURL('**/courses', { waitUntil: 'commit', timeout: 15000 })
    await page.getByText(/Python/).first().waitFor({ timeout: 15000 })
    console.log('Catalogue visible while CSS pending')
  }
  release()
  await page.waitForFunction(() => [1, 2].every(id => getComputedStyle(document.documentElement).getPropertyValue('--sheet-' + id).trim() === 'ready'))
  await page.getByRole('heading').first().waitFor()
  assert.equal(requests, 2)
  assert.deepEqual(errors, [])
  if (baseline) assert.equal(ready, false)
  else assert.ok(ready, 'Navigation must work before external fonts arrive')
  console.log('Both delayed stylesheets applied')
} finally {
  release()
  await browser.close()
}
