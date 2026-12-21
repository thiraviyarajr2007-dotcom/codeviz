import {chromium} from 'playwright'
import {AxeBuilder} from '@axe-core/playwright'
import fs from 'node:fs'
const [tag='after',port='4173']=process.argv.slice(2)
const dir='test-results/release20/'
fs.mkdirSync(dir,{recursive:true})
const browser=await chromium.launch({channel:'chrome'})
const context=await browser.newContext({hasTouch:true,reducedMotion:'reduce'})
const page=await context.newPage()
page.setDefaultTimeout(90000)
await page.route('https://fonts.**',route=>route.abort())
page.on('pageerror',e=>console.log('ERROR',e.message))
page.on('response',r=>{if(r.status()>=400)console.log(r.status(),r.url().split('?')[0])})
page.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,90))})
await page.addInitScript(()=>{
 window.cls=0
 new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.cls+=e.value}).observe({type:'layout-shift',buffered:true})
 new PerformanceObserver(l=>window.lcp=l.getEntries().at(-1).startTime).observe({type:'largest-contentful-paint',buffered:true})
})
const routes=['/','/courses','/courses/python','/workspace?course=python&lesson=py-3','/workspace?course=dsa&lesson=dsa-1','/practice','/workspace/mobile','/support','/pricing','/checkout','/internships','/missing','/workspace','/courses/missing',...['bubble-sort','stack-queue-linked-list','binary-trees-graph-traversal','python-tracing','c-pointers','sql-joins','postgresql'].map(s=>'/visualize/'+s)]
for(const [i,path] of routes.entries()){
 if(tag==='audit' && ![2,3,4,6,8,9,14,15].includes(i))continue
 if(process.argv[4]==='changed' && i>9)continue
 await page.setViewportSize({width:1366,height:768})
 await page.goto('http://127.0.0.1:'+port+path,{waitUntil:'domcontentloaded'})
 await page.waitForFunction(()=>document.body.innerText.length>40)
 await page.waitForTimeout(450)
 console.log(path,await page.evaluate(()=>[document.body.innerText.slice(0,105),window.lcp,window.cls,performance.getEntriesByType('resource').filter(x=>x.initiatorType==='script').reduce((a,x)=>a+x.encodedBodySize,0)]))
 if(i<6)await page.screenshot({path:dir+tag+i+'.png'})
 if(i===1)console.log(await page.locator('a').evaluateAll(xs=>xs.map(x=>x.pathname)))
 if(tag!=='before'||i<2)console.log('axe',(await new AxeBuilder({page}).analyze()).violations.map(v=>[v.id,v.nodes.length,v.nodes[0].target.join(' ')]))
 if(tag==='audit')continue
 for(const [width,height] of [[320,568],[375,812],[393,873],[430,932],[768,1024],[1024,768],[1280,720],[1366,768],[1920,1080],[2560,1440]]){
 await page.setViewportSize({width,height})
 await page.waitForTimeout(100)
 const extra=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
 if(extra)console.log('overflow',width,extra)
 if(width===320&&i<6)await page.screenshot({path:dir+tag+i+'m.png'})
 }
}
await browser.close()

