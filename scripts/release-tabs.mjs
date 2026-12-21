import { chromium } from 'playwright'
import assert from 'node:assert/strict'

const base = process.env.PREVIEW_URL || 'http://127.0.0.1:4216'
const before = process.argv.includes('--baseline')
const key = 'codeviz_prototype_state_v1'
const browser = await chromium.launch({channel:'chrome'})
try {
  const context = await browser.newContext()
  context.setDefaultTimeout(90000)
  await context.route('https://fonts.**', r => r.abort())
  const a = await context.newPage()
  const b = await context.newPage()
  const read = p => p.evaluate(k => JSON.parse(localStorage.getItem(k)).completedLessons, key)
  const mark = (p, name) => p.getByRole('button', { name: 'Mark lesson ' + name, exact: true })
  const lesson = id => base + '/workspace?course=python&lesson=py-' + id
  await a.goto(lesson(7))
  await mark(a,'complete').waitFor()
  await b.goto(lesson(3))
  await mark(b,'incomplete').waitFor()
  await mark(a,'complete').click()
  await a.waitForFunction(k => JSON.parse(localStorage.getItem(k)).completedLessons.includes('py-7'),key)
  await mark(b,'incomplete').click()
  await b.waitForFunction(k => !JSON.parse(localStorage.getItem(k)).completedLessons.includes('py-3'),key)
  console.log('after independent edits', await read(a))
  assert.equal((await read(a)).includes('py-7'), !before)
  if (!before) {
    await a.evaluate(k => {
      const save = Storage.prototype.setItem
      Storage.prototype.setItem = function(name,value) {
        if (name === k && window.blockSave) throw Error('quota')
        return save.call(this,name,value)
      }
      window.blockSave = true
    },key)
    await mark(a,'incomplete').click()
    await a.getByText('Retry save').waitFor()
    await mark(b,'complete').click()
    await b.waitForFunction(k => JSON.parse(localStorage.getItem(k)).completedLessons.includes('py-3'),key)
    await a.evaluate(() => { window.blockSave = false })
    await a.getByText('Retry save').click()
    await a.getByText('Retry save').waitFor({state:'hidden'})
    const result = await read(a)
    assert.ok(result.includes('py-3') && !result.includes('py-7'))
    console.log('PASS quota retry retained other edit')
    await b.close()
  } else await b.close()
  await a.evaluate(k => localStorage.setItem(k,JSON.stringify({completedLessons:null})),key)
  await a.goto(base + '/courses')
  const catalog = a.getByLabel('Search courses')
  const failure = a.getByRole('button',{name:'Reload page'})
  await catalog.or(failure).first().waitFor()
  console.log('catalog visible',await catalog.isVisible())
  assert.equal(await catalog.isVisible(), !before)
  if (!before) {
    await a.getByText(/Invalid progress data/).waitFor()
    assert.deepEqual(await read(a), [])
  }
} finally { await browser.close() }
