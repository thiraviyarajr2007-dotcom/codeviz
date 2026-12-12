import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
const root = 'audit_reports/manus_phase_1_reverification';
fs.mkdirSync(root + '/evidence/after', { recursive: true });
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE;
const browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath } : {}) });
const context = await browser.newContext();
const page = await context.newPage();
const errors = []; page.on('pageerror', error => errors.push(error.message));
const failedRequests = []; page.on('requestfailed', request => failedRequests.push({ url: request.url(), error: request.failure()?.errorText }));
const routes = ['/', '/courses', '/courses/python', '/courses/dsa', '/courses/c-pointers', '/courses/sql-postgresql', '/login', '/signup', '/forgot-password', '/dashboard', '/my-learning', '/profile', '/workspace?course=dsa&lesson=dsa-1', '/workspace/mobile', '/workspace?course=c-pointers&lesson=c-8', '/workspace?course=sql-postgresql&lesson=sql-6', '/practice', '/notifications', '/internships', '/internships/applications', '/support', '/pricing', '/checkout', '/admin', '/admin/courses', '/admin/internships', '/admin/settings', '/visualize/bubble-sort', '/visualize/stack-queue-linked-list', '/visualize/binary-trees-graph-traversal', '/visualize/python-tracing', '/visualize/c-pointers', '/visualize/sql-joins', '/visualize/postgresql', '/does-not-exist', '/workspace?course=unknown', '/workspace?course=dsa&lesson=unknown'];
const sizes = [[1920,1080],[1440,900],[1366,768],[1024,768],[768,1024],[430,932],[390,844],[360,800],[320,568],[844,390]];
const matrix = [], accessibility = [];
for (const [width,height] of sizes) {
 await page.setViewportSize({width,height});
 const selected = [1440,320].includes(width) ? routes : ['/', '/workspace?course=dsa&lesson=dsa-1', '/visualize/stack-queue-linked-list'];
 for (const [index,route] of selected.entries()) {
  const response = await page.goto('http://127.0.0.1:4173'+route); await page.locator('h1').first().waitFor(); await page.evaluate(() => document.fonts.ready);
  const overflow = await page.evaluate(()=>document.documentElement.scrollWidth > innerWidth + 1);
  const filename = 'evidence/after/'+width+'-'+routes.indexOf(route)+'.png';
  await page.screenshot({path:root+'/'+filename,fullPage:true});
  matrix.push({route,width,height,status:response?.ok() && !overflow ? 'PASS':'FAIL',overflow,screenshot:filename});
  if(width===1440 && [0,12,28,20].includes(routes.indexOf(route))) accessibility.push({route,violations:(await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()).violations});
  if(width===1440) { await page.reload(); await page.locator('h1').first().waitFor(); }
 }
}
await page.emulateMedia({reducedMotion:'reduce'});await page.goto('http://127.0.0.1:4173/workspace?course=dsa&lesson=dsa-1');
const reducedMotion = await page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches);
await page.setViewportSize({width:720,height:450});await page.evaluate(()=>document.documentElement.style.fontSize='200%');
const zoomReflowOverflow = await page.evaluate(()=>document.documentElement.scrollWidth > innerWidth+1);
await page.screenshot({path:root+'/evidence/after/text-zoom-200.png',fullPage:true});
const deployed = [];
for(const url of ['https://codeviz-roan.vercel.app/courses','https://codeviz-roan.vercel.app/workspace?course=dsa&lesson=dsa-1','https://log2base2.com/']) {
 try {const response = await page.goto(url,{timeout:30000,waitUntil:'domcontentloaded'});await page.waitForTimeout(1000);deployed.push({url,status:response?.status(),title:await page.title(),text:(await page.locator('body').innerText()).slice(0,7000)});} catch(error){deployed.push({url,error:String(error)});}
}
await browser.close();
fs.writeFileSync(root+'/browser-results.json',JSON.stringify({matrix,accessibility,errors,failedRequests,reducedMotion,zoomReflowOverflow,deployed},null,2));
fs.writeFileSync(root+'/CODE_VIZ_RESPONSIVE_TEST_MATRIX.csv','route,width,height,status,overflow,screenshot\n'+matrix.map(row=>Object.values(row).map(v=>JSON.stringify(v)).join(',')).join('\n'));
console.log(JSON.stringify({checks:matrix.length,failures:matrix.filter(x=>x.status==='FAIL'),axe:accessibility.map(x=>({route:x.route,violations:x.violations.map(v=>v.id)})),errors,reducedMotion,zoomReflowOverflow},null,2));
