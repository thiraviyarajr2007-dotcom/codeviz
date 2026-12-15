import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, headless: true, args: ['--no-sandbox'] });
const base = process.env.QA_BASE_URL || 'http://127.0.0.1:4173';
const routes = ['/', '/courses/python', '/courses', '/visualize', '/workspace?course=python&lesson=py-3', '/visualize/bubble-sort', '/practice', '/dashboard'];
const results = [];
const out = process.env.QA_OUTPUT || '/tmp/codeviz-visual-qa';
await mkdir(out, {recursive:true});
for (const width of [1920,1440,1024,768,390]) {
  const page = await browser.newPage({viewport:{width,height: width === 390 ? 844 : 1080}});
  const errors = [];
  page.on('pageerror', e=>errors.push(e.message));
  for (const [index,route] of routes.entries()) {
    await page.goto(base+route, {waitUntil:'networkidle'});
    await page.locator('body').waitFor();
    const overflow = await page.evaluate(()=>({scroll:document.documentElement.scrollWidth, viewport:innerWidth}));
    const title = await page.locator('h1').first().textContent().catch(()=>null);
    await page.screenshot({path:`${out}/${width}-${index}.png`,fullPage:true,animations:'disabled'});
    const accessibility = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
    results.push({width,route,title,overflow:overflow.scroll>overflow.viewport,errors:[...errors],status:await page.url(),
      accessibility: accessibility.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}))});
    if(route==='/') {
      await page.getByRole('button',{name:'Next Step'}).click();
      if(!await page.getByText('Step 2 of 4').isVisible()) throw new Error('Trace did not advance');
      await page.getByRole('button',{name:'Reset'}).click();
      if(!await page.getByText('Step 1 of 4').isVisible()) throw new Error('Trace did not reset');
    }
  }
  await page.close();
}
await writeFile(`${out}/results.json`,JSON.stringify(results,null,2));
await browser.close();
