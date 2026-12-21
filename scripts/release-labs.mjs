import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
const page=await browser.newPage({hasTouch:true,viewport:{width:1280,height:720}})
page.setDefaultTimeout(15000)
await page.route('https://fonts.**',r=>r.abort())
const visit=async path=>{
 await page.goto('http://127.0.0.1:4173'+path)
 await page.waitForFunction(()=>document.body.innerText.length>40)
}
page.on('pageerror',e=>console.log('ERROR',e.message))
const button=name=>page.getByRole('button',{name,exact:true}).first()
async function check(name,fn){
 try{await fn(); console.log('PASS',name)}catch(e){console.log('FAIL',name,e.message.slice(0,220));process.exitCode=1}
}
for(const route of ['dashboard','my-learning','profile','notifications','internships/applications','admin','admin/courses','admin/settings','admin/internships']){
 await check(route,async()=>{
 await visit('/'+route)
 assert.equal(new URL(page.url()).pathname,'/'+route)
 console.log((await page.locator('body').innerText()).slice(0,55).replaceAll('\n',' '))
 })
}
await check('bookmark refresh',async()=>{
 await visit('/courses')
 const mark=page.locator('button[aria-label*="ookmark"]').first()
 const old=await mark.getAttribute('aria-pressed')
 await mark.click();await page.reload()
 assert.equal(await mark.getAttribute('aria-pressed'),String(old==='false'))
})
for(const route of ['bubble-sort','python-tracing','c-pointers','sql-joins','postgresql','binary-trees-graph-traversal','stack-queue-linked-list']){
 await check(route,async()=>{
 await visit('/visualize/'+route)
 await button('Next Step').click()
 await button('Previous Step').click()
 await button('Play').click()
 await button('Pause').click()
 if(route!=='stack-queue-linked-list'){
 const range=page.getByLabel('Step scrubber')
 await range.scrollIntoViewIfNeeded()
 const box=await range.boundingBox()
 const x=box.x+6,y=box.y+box.height/2
 await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(box.x+box.width-6,y,{steps:5});await page.mouse.up()
 await range.press('End')
 assert.equal(await range.inputValue(),await range.getAttribute('max'))
 await button('Play').click();await button('Pause').click()
 await button('Reset').click()
 assert.equal(await range.inputValue(),await range.getAttribute('min')??'0')
 }
 })
}
await browser.close()
