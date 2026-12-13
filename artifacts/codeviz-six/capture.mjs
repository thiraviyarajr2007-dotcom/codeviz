// Copy this script + visual-targets.json into the integration directory; use the repository's Playwright.
// Run from repo root with CV_BASE_URL, CV_REFERENCES, CV_OUTPUT and (if needed) CV_DEMO_STORAGE set.
import { chromium } from 'playwright';
import { readFile, mkdir, writeFile, access } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const here=dirname(fileURLToPath(import.meta.url));
const allTargets=JSON.parse(await readFile(resolve(here,'visual-targets.json'),'utf8'));
const selected=new Set((process.env.CV_SCREENS||'').split(',').map(s=>s.trim()).filter(Boolean));
const targets=allTargets.filter(t=>!selected.size||selected.has(t.id));
if(!targets.length)throw new Error('No matching visual targets');
const base=process.env.CV_BASE_URL||'http://localhost:5173';
const refs=resolve(process.env.CV_REFERENCES||'design-references/codeviz-six');
const output=resolve(process.env.CV_OUTPUT||'artifacts/codeviz-six/after');
const storage=process.env.CV_DEMO_STORAGE;
await mkdir(output,{recursive:true});
const browser=await chromium.launch({headless:true, ...(process.env.CV_CHROME_PATH ? {executablePath:process.env.CV_CHROME_PATH} : {})});
const report=[];
try {
 for(const t of targets){
  await access(resolve(refs,t.reference));
  const entry={id:t.id,route:t.route,viewport:[t.width,t.height],dpr:t.dpr,errors:[],responsive:[]};report.push(entry);
  const context=await browser.newContext({viewport:{width:t.width,height:t.height},deviceScaleFactor:t.dpr,colorScheme:'light',reducedMotion:'reduce',...(storage?{storageState:storage}:{})});
  const page=await context.newPage();
  page.on('pageerror',e=>entry.errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')entry.errors.push(m.text());});
  page.on('response',r=>{if(r.status()>=400)entry.errors.push(`${r.status()} ${r.url()}`);});
  try{
   const response=await page.goto(new URL(t.route,base).href,{waitUntil:'domcontentloaded'});
   entry.httpStatus=response?.status();
   // Agent must replace/add a deterministic route-specific readiness assertion here.
   // A test must fail for a login redirect or missing expected screen root.
   if(!response?.ok())throw new Error(`Navigation failed: ${entry.httpStatus}`);
   await page.locator(`[data-cv-screen="${t.id}"]`).waitFor({state:'visible',timeout:15000});
   await page.evaluate(async()=>{await document.fonts.ready;await Promise.all(Array.from(document.images).map(i=>i.decode().catch(()=>{})));});
   entry.fonts=await page.evaluate(()=>({inter:document.fonts.check('400 16px Inter'),mono:document.fonts.check('400 13px "JetBrains Mono"'),broken:[...document.images].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src)}));
   // Validate loaded font sources separately; document.fonts.check alone is not proof of actual font use.
   entry.layout=await page.evaluate(()=>({width:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,innerWidth:window.innerWidth}));
   await page.screenshot({path:resolve(output,`${t.id}.png`),fullPage:true,animations:'disabled',caret:'hide',scale:'device'});
   for(const width of [1440,1024,768,390,360]){
    await page.setViewportSize({width,height:900});
    await page.evaluate(()=>document.fonts.ready);
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+1);
    entry.responsive.push({width,overflow});
    if([1440,390].includes(width))await page.screenshot({path:resolve(output,`${t.id}-${width}.png`),fullPage:true,animations:'disabled',caret:'hide',scale:'css'});
   }
  }catch(e){entry.blocker=String(e);}finally{await context.close();}
 }
}finally{await browser.close();await writeFile(resolve(output,'capture-report.json'),JSON.stringify(report,null,2));}
if(report.some(x=>x.blocker||x.errors.length||x.fonts?.broken.length||x.responsive.some(v=>v.overflow)))process.exitCode=1;
