import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import {build} from 'esbuild'
import fs from 'node:fs'
const out='test-results/release20/'
await build({entryPoints:['src/data/catalog.ts'],bundle:true,format:'esm',outfile:out+'catalog.mjs'})
const {COURSES,getOrderedCourseLessons}=await import('../'+out+'catalog.mjs')
const b=await chromium.launch({channel:'chrome'})
const p=await b.newPage({hasTouch:true,viewport:{width:393,height:873}})
await p.route('https://fonts.**',r=>r.abort())
p.setDefaultTimeout(30000)
const base='http://127.0.0.1:4173'
const go=async path=>{await p.goto(base+path);await p.waitForFunction(()=>document.body.innerText.length>45)}
const btn=name=>p.getByRole('button',{name,exact:true})
const link=name=>p.getByRole('link',{name}).first()
let failures=0
async function check(name,fn){try{await fn();console.log('PASS',name)}catch(e){failures++;console.log('FAIL',name,e.message.slice(0,300),p.url())}}
await check('lazy page failure and recovery',async()=>{
 await p.route('**/FaqSupportPage-*.js',route=>route.abort(),{times:1})
 await go('/support')
 await btn('Reload page').click()
 await p.locator('h1').first().waitFor()
 assert.equal(await btn('Reload page').count(),0)
})
await check('catalog empty and reset',async()=>{
 await go('/courses')
 await p.getByLabel('Search courses').fill('zzz-nothing')
 await btn('Clear filters').click()
 assert.equal(await p.getByLabel('Search courses').inputValue(),'')
})
await check('mobile landing to lesson',async()=>{
 await go('/');await link('Start Learning Free').hover();await link('Start Learning Free').tap()
 await p.locator('a[href="/courses/python"]:visible').first().tap()
 await p.locator('a[href*="course=python&lesson="]:visible').first().tap()
 await p.waitForURL('**/workspace?**');await link(/Next Lesson/).click()
 await p.goBack();await p.goForward()
})
await check('replay, pause, edit, reload, reset, checkpoint',async()=>{
 await go('/workspace?course=python&lesson=py-3')
 await btn('Final step').tap();await btn('Play').tap()
 await btn('Pause').click();assert.match(await p.locator('.cv6-step').innerText(),/Step 1 /)
 await btn('Next Step').focus();await p.keyboard.press('Enter')
 assert.match(await p.locator('.cv6-step').innerText(),/Step 2 /)
 await btn('Reset').tap()
 const pad=p.getByLabel('Python scratchpad');const original=await pad.inputValue()
 await pad.fill('print(42)');await p.reload();assert.equal(await pad.inputValue(),'print(42)')
 await p.locator('.cv6-practice button').filter({hasText:/Reset/}).first().click();assert.equal(await pad.inputValue(),original)
 await btn('Quick Check').click();await p.getByRole('radio').first().check();await btn('Check Answer').tap()
 await p.getByText(/Correct\.|Try again\./).first().waitFor()
})
await check('invalid array, recovery and oversized shared step',async()=>{
 await go('/workspace?course=dsa&lesson=dsa-1&step=200')
 await btn('Previous Step').click();assert(await btn('Next Step').isEnabled())
 const input=p.getByLabel('Sorted array',{exact:true})
 await input.fill('1e1,22');await btn('Apply array').click();await p.getByRole('alert').first().waitFor()
 await input.fill('0,0,99');await btn('Apply array').click();assert.equal(await p.getByRole('alert').count(),0)
})
await check('quiz',async()=>{await go('/practice');await p.getByRole('radio').first().click();await btn('Check Answer').click();await p.getByRole('button',{name:/Next Question/}).click()})
await p.setViewportSize({width:1280,height:720})
for(const c of process.argv.includes('--quick') ? [] : COURSES){
 await check(c.slug,async()=>{await go('/courses/'+c.slug);await p.locator('h1').first().waitFor()})
 const lessons=getOrderedCourseLessons(c).filter(l=>l.availability!=='planned')
 console.log(c.slug,c.modules.length,lessons.length,c.codingProblems?.length)
 for(const [i,l] of lessons.entries())await check(l.id,async()=>{
   await go('/workspace?course='+c.slug+'&lesson='+l.id)
   const data=await p.evaluate(()=>[document.body.innerText,[...document.links].filter(a=>/Prev Lesson|Next Lesson/.test(a.innerText)).map(a=>new URL(a.href).searchParams.get('lesson'))])
   assert(data[0].includes(l.title),data[0].slice(0,110))
   for(const n of [lessons[i-1],lessons[i+1]])if(n)assert(data[1].includes(n.id),JSON.stringify(data[1]))
 })
}
await b.close()
if(failures)process.exitCode=1
