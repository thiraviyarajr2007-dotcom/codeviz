import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const browser = await chromium.launch({ channel: 'chrome' })
const root = process.env.PREVIEW_URL || 'http://127.0.0.1:4173'
const before = process.argv.includes('--baseline')
try {
  for (const timed of [true, false]) {
    const page = await browser.newPage()
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    await page.route('https://fonts.**', r => r.abort())
    if (timed) {
      const start = new Date('2026-01-01T00:00:00Z')
      await page.clock.install({ time: start })
      await page.clock.pauseAt(new Date(+start + 60000))
    }
    await page.goto(root + '/visualize/postgresql')
    const button = name => page.getByRole('button', { name, exact: true })
    const speed = page.locator('#viz-speed')
    await speed.selectOption('2')
    const scrub = page.getByLabel('Step scrubber')
    const check = async n => assert.equal(await scrub.inputValue(), String(n))
    const advance = ms => page.clock.runFor(ms)
    await button('Play').scrollIntoViewIfNeeded()
    await page.evaluate(() => {
      window.events = []
      for (const type of ['pointerdown','pointerup','click']) document.addEventListener(type, e => {
        const target = e.target.closest('button')
        if (target) window.events.push([type, target.innerText.trim(), document.querySelector('[aria-label="Step scrubber"]').value])
      }, true)
    })
    for (let i = 0; i < (timed ? 5 : 3); i++) {
      await button('Reset').press('Enter')
      if (timed) {
        await button('Play').press('Enter')
        await advance(600)
        await check(1)
        await advance(599)
        await button('Pause').press('Enter')
        await advance(1200)
        await check(1)
        await button('Play').press('Enter')
        await advance(600)
        await check(2)
        await button('Play').press('Enter')
        await check(0)
        await advance(550)
        await speed.selectOption('0.5')
        await advance(100)
        await check(0)
        await button('Pause').press('Enter')
        await speed.selectOption('2')
        await button('Play').press('Enter')
        await advance(599)
        await check(0)
        await advance(1)
        await check(1)
        await button('Reset').press('Enter')
        await advance(2500)
        await check(0)
      }
      const box = await button('Play').boundingBox()
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
      await button('Play').press('Enter')
      if (timed) await advance(1199)
      else await page.waitForTimeout(720)
      await page.mouse.down()
      if (timed) await advance(1)
      await button('Play').waitFor()
      await check(2)
      await page.mouse.up()
      const events = await page.evaluate(() => window.events.slice(-3))
      console.log(timed ? 'clock' : 'live', i, events, 'after', await scrub.inputValue())
      assert.equal(events[0][1], 'Pause')
      assert.equal(events[1][1], 'Play')
      if (before) assert.equal(await button('Pause').count() > 0 || await scrub.inputValue() !== '2', true)
      else {
        if (timed) await advance(650)
        else await page.waitForTimeout(650)
        await check(2)
        await button('Play').click()
        await button('Pause').waitFor()
        await button('Reset').press('Enter')
      }
    }
    if (timed && !before) {
      await button('Play').press('Enter')
      await advance(1199)
      await button('Pause').focus()
      await page.keyboard.down('Space')
      await advance(1)
      await page.keyboard.up('Space')
      await advance(650)
      await check(2)
      await button('Play').press('Space')
      await check(0)
      console.log('PASS held Space and deliberate replay')
    }
    assert.deepEqual(errors, [])
    await page.close()
  }
} finally {
  await browser.close()
}
