import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'

const dir = 'test-results/release20'
await mkdir(dir, { recursive: true })
const browser = await chromium.launch({ channel: 'chrome' })
const page = await browser.newPage({ hasTouch: true, viewport: { width: 1280, height: 720 } })
page.setDefaultTimeout(30000)
await page.route('https://fonts.**', route => route.abort())
const errors = []
page.on('pageerror', error => errors.push(error.message))
const visit = path => page.goto('http://127.0.0.1:4173' + path)
const button = name => page.getByRole('button', { name, exact: true }).first()
async function check(name, fn) {
  try {
    await fn()
    console.log('PASS', name)
  } catch (error) {
    console.error('FAIL', name, error.stack.slice(0, 460))
    process.exitCode = 1
  }
}

try {
  if (process.argv.includes('--postgres-clock')) {
    // Repeat the short 2x trace without racing the end-of-trace replay button.
    const start = new Date('2026-01-01T00:00:00Z')
    await page.clock.install({ time: start })
    await page.clock.pauseAt(new Date(start.getTime() + 60000))
    await visit('/visualize/postgresql')
    const scrub = page.getByLabel('Step scrubber')
    await page.locator('#viz-speed').selectOption('2')
    await button('Play').press('Enter')
    await page.clock.runFor(600)
    assert.equal(await scrub.inputValue(), '1')
    await page.clock.runFor(599)
    await button('Pause').press('Enter')
    await page.clock.runFor(1200)
    assert.equal(await scrub.inputValue(), '1')
    await button('Play').press('Enter')
    await page.clock.runFor(600)
    assert.equal(await scrub.inputValue(), '2')
    await button('Play').press('Enter')
    assert.equal(await scrub.inputValue(), '0')
    assert.deepEqual(errors, [])
    console.log('PASS PostgreSQL 2x timed pause, resume and replay')
  } else {
  for (const route of ['bubble-sort', 'python-tracing', 'c-pointers', 'sql-joins', 'postgresql', 'binary-trees-graph-traversal', 'stack-queue-linked-list']) {
    await check(route, async () => {
      await visit('/visualize/' + route)
      const linear = route === 'stack-queue-linked-list'
      const speed = page.locator(linear ? '.cv6-speed select' : '#viz-speed').first()
      // The three-frame PostgreSQL trace has only one intermediate frame.
      // Give a real pointer time to pause there before the button becomes Replay.
      const rate = route === 'postgresql' ? '0.5' : '2'
      await speed.selectOption(rate)
      assert.equal(await speed.inputValue(), rate)
      await button('Play').tap()
      await page.waitForFunction(() => {
        const range = document.querySelector('[aria-label="Step scrubber"]')
        return range ? Number(range.value) > 0 : !document.querySelector('.cv6-step')?.textContent.startsWith('Step 1 /')
      })
      await button('Pause').click()
      const read = () => linear ? page.locator('.cv6-step').first().innerText() : page.getByLabel('Step scrubber').inputValue()
      const paused = await read()
      await button('Play').waitFor()
      await page.waitForTimeout(Math.ceil(1200 / Number(rate)) + 150)
      assert.equal(await read(), paused, 'no ticks after pause')
      await speed.selectOption('2')
      await button('Play').click()
      await button('Reset').click()
      const first = await read()
      assert.match(first, /^(0$|Step 1 )/)
      await button('Next Step').press('Enter')
      assert.notEqual(await read(), first)
      await button('Previous Step').click()
      assert.equal(await read(), first, 'previous returns to start')
      if (linear) await button('Final step').click()
      else await page.getByLabel('Step scrubber').press('End')
      assert.ok(await button('Next Step').isDisabled())
      await button('Play').click()
      await button('Pause').click()
      await button('Reset').click()
      assert.equal(await read(), first, 'reset after replay')
    })
  }
  await check('invalid input, recovery, final order and refresh', async () => {
    await visit('/visualize/bubble-sort?input=1,,2')
    await page.locator('#array-error').waitFor()
    const field = page.getByLabel('Custom array values')
    await field.fill('1e1, 3')
    await field.press('Enter')
    await page.getByText('Enter 2 to 8 integers between 1 and 99.', { exact: true }).waitFor()
    await field.fill('99, 1, 1')
    await button('Apply').click()
    await page.locator('#array-error').waitFor({ state: 'detached' })
    await page.getByLabel('Step scrubber').press('End')
    await page.reload()
    await page.getByText(/Sorting complete in 3 comparisons and 2 swaps/).first().waitFor()
    assert.equal(await field.inputValue(), '99, 1, 1')
  })
  for (const lesson of ['py-3','py-2']) {
    await check('scratchpad ' + lesson, async () => {
      await page.setViewportSize(lesson === 'py-3' ? { width: 393, height: 873 } : { width: 1280, height: 720 })
      await visit('/workspace?course=python&lesson=' + lesson)
      const editor = page.locator('textarea:visible').first()
      await editor.waitFor()
      const draft = 'if True:\n    print(42)'
      await editor.fill(draft)
      await editor.press('Control+a')
      await page.keyboard.press('Control+c')
      await editor.press('End')
      await editor.press('Enter')
      await page.keyboard.press('Control+v')
      const pasted = draft + '\n' + draft
      assert.equal(await editor.inputValue(), pasted)
      await button('Reset to Starter Code').tap()
      assert.notEqual(await editor.inputValue(), pasted)
      await button('Undo reset').click()
      assert.equal(await editor.inputValue(), pasted)
      await page.reload()
      await page.waitForFunction(text => Array.from(document.querySelectorAll('textarea')).some(el => el.value === text), pasted)
      await editor.scrollIntoViewIfNeeded()
      await page.screenshot({ path: dir + '/editor-' + lesson + '.png' })
      await button('Reset to Starter Code').click()
    })
  }
  await check('DFS path and final return, BFS queue', async () => {
    await visit('/visualize/binary-trees-graph-traversal')
    const scrub = page.getByLabel('Step scrubber')
    await page.getByText('[5, 15]', { exact: true }).waitFor()
    await button('DFS (Pre-order)').click()
    for (const path of ['10', '10, 5', '10, 5, 2', '10, 5, 7', '10, 15', '10, 15, 12', '10, 15, 20', '']) {
      await page.getByText('Call Stack', { exact: true }).locator('..').getByText('[' + path + ']', { exact: true }).waitFor()
      await page.getByText(path ? 'Line 3' : 'Line 6', { exact: true }).first().waitFor()
      if (path) await scrub.press('ArrowRight')
    }
    await page.getByText(/Pre-order DFS complete/).first().waitFor()
  })
  await check('full outer join unmatched student', async () => {
    await visit('/visualize/sql-joins')
    await button('FULL OUTER JOIN').click()
    const scrub = page.getByLabel('Step scrubber')
    await scrub.press('End')
    await scrub.press('ArrowLeft')
    await page.getByText(/FULL OUTER JOIN keeps this row/).first().waitFor()
  })
  await check('quiz deep links and recovery', async () => {
    for (const query of ['course=python&module=does-not-exist', 'course=dsa&module=py-m7', 'course=nope']) {
      await visit('/practice?' + query)
      await page.getByText('No matching practice questions').waitFor()
      assert.equal(await page.getByRole('radio').count(), 0)
      await page.getByRole('link', { name: 'Browse all questions' }).click()
      await page.getByText('Question 1 of 18').waitFor()
    }
    await visit('/practice?module=py-m7')
    await page.getByText('Question 1 of 1', { exact: true }).waitFor()
    assert.equal(await page.getByRole('button', { name: /Python/ }).first().getAttribute('aria-pressed'), 'true')
  })
  assert.deepEqual(errors, [])
  }
} finally {
  await browser.close()
}
