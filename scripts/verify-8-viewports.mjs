import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const BASE_URL = process.env.PREVIEW_URL || 'http://127.0.0.1:4173';

const ROUTES = [
  '/',
  '/courses',
  '/workspace',
  '/practice',
  '/dashboard',
  '/visualize/postgresql',
];

const VIEWPORTS = [
  { name: '1920x1080', width: 1920, height: 1080 },
  { name: '1440x900', width: 1440, height: 900 },
  { name: '1280x800', width: 1280, height: 800 },
  { name: '1024x768', width: 1024, height: 768 },
  { name: '768x1024', width: 768, height: 1024 },
  { name: '430x932', width: 430, height: 932 },
  { name: '390x844', width: 390, height: 844 },
  { name: '360x800', width: 360, height: 800 },
];

const EXTRA_ROUTES = [
  '/visualize/c-pointers',
  '/visualize/sql-joins',
  '/visualize/binary-trees-graph-traversal',
  '/visualize/computed-traces',
  '/visualize/python-tracing',
  '/my-learning',
  '/profile',
  '/internships',
  '/arena',
];

const EXTRA_VIEWPORTS = [
  { name: '1440x900', width: 1440, height: 900 },
  { name: '390x844', width: 390, height: 844 },
];

const THEMES = ['light', 'dark'];

async function launchBrowser() {
  const envExec = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE;
  if (envExec && fs.existsSync(envExec)) {
    return chromium.launch({ headless: true, executablePath: envExec });
  }
  try {
    return await chromium.launch({ headless: true });
  } catch {
    const localMsPlaywright = path.join(process.env.LOCALAPPDATA || '', 'ms-playwright');
    if (fs.existsSync(localMsPlaywright)) {
      const dirs = fs.readdirSync(localMsPlaywright).filter(d => d.startsWith('chromium-')).sort().reverse();
      for (const d of dirs) {
        const candidate = path.join(localMsPlaywright, d, 'chrome-win64', 'chrome.exe');
        if (fs.existsSync(candidate)) {
          return chromium.launch({ headless: true, executablePath: candidate });
        }
      }
    }
    return chromium.launch({ headless: true, channel: 'chrome' });
  }
}

async function run() {
  const browser = await launchBrowser();
  const overflows = [];
  const mobileColumnChecks = [];
  const consoleErrors = [];
  const pageErrors = [];
  const shortcutResults = [];
  let totalChecks = 0;

  try {
    for (const theme of THEMES) {
      const context = await browser.newContext({
        colorScheme: theme,
        viewport: { width: VIEWPORTS[0].width, height: VIEWPORTS[0].height },
      });

      await context.addInitScript((mode) => {
        try {
          window.localStorage.setItem('codeviz.theme', mode);
        } catch {
          // Ignore storage restrictions
        }
      }, theme);

      const page = await context.newPage();
      page.setDefaultTimeout(30000);

      let activeContextLabel = `${theme}:init`;
      page.on('console', msg => {
        if (msg.type() === 'error') {
          consoleErrors.push({ context: activeContextLabel, text: msg.text() });
        }
      });
      page.on('pageerror', err => {
        pageErrors.push({ context: activeContextLabel, text: err.message });
      });

      for (const route of ROUTES) {
        for (const vp of VIEWPORTS) {
          activeContextLabel = `${theme} ${route} @ ${vp.name}`;
          await page.setViewportSize({ width: vp.width, height: vp.height });
          await page.goto(`${BASE_URL}${route}`, { waitUntil: 'domcontentloaded' });
          await page.waitForFunction(() => document.body.innerText.trim().length > 20);
          await page.waitForTimeout(150);

          const metrics = await page.evaluate(() => ({
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
            themeAttr: document.documentElement.dataset.theme || document.documentElement.className,
          }));

          totalChecks += 1;
          if (metrics.scrollWidth > metrics.innerWidth) {
            overflows.push({
              theme,
              route,
              viewport: vp.name,
              scrollWidth: metrics.scrollWidth,
              innerWidth: metrics.innerWidth,
              delta: metrics.scrollWidth - metrics.innerWidth,
            });
          }
        }
      }

      // Smoke sweep for Sprint 2-4 routes at desktop (1440x900) and mobile (390x844)
      for (const route of EXTRA_ROUTES) {
        for (const vp of EXTRA_VIEWPORTS) {
          activeContextLabel = `${theme} ${route} @ ${vp.name}`;
          await page.setViewportSize({ width: vp.width, height: vp.height });
          await page.goto(`${BASE_URL}${route}`, { waitUntil: 'domcontentloaded' });
          await page.waitForFunction(() => document.body.innerText.trim().length > 20);
          await page.waitForTimeout(150);

          const overflow = await page.evaluate(() => ({
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
          }));
          totalChecks += 1;
          if (overflow.scrollWidth > overflow.innerWidth) {
            overflows.push({
              theme,
              route,
              viewport: vp.name,
              scrollWidth: overflow.scrollWidth,
              innerWidth: overflow.innerWidth,
            });
          }
        }
      }

      // Explicit mobile workspace width & Core Concept column-width check (390x844)
      {
        const mobileRoute = '/workspace/mobile?course=python&lesson=py-7';
        activeContextLabel = `${theme} ${mobileRoute} @ 390x844`;
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto(`${BASE_URL}${mobileRoute}`, { waitUntil: 'domcontentloaded' });
        await page.waitForFunction(() => document.body.innerText.trim().length > 20);
        await page.waitForTimeout(200);

        const mobileCheck = await page.evaluate(() => {
          const overflow = {
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
          };
          const heading = Array.from(document.querySelectorAll('div, span')).find(
            (el) => el.textContent?.trim() === 'Core Concept'
          );
          const conceptBox = heading?.parentElement;
          const rect = conceptBox ? conceptBox.getBoundingClientRect() : null;
          return {
            overflow,
            coreConceptWidth: rect ? Math.round(rect.width) : 0,
          };
        });

        totalChecks += 1;
        if (mobileCheck.overflow.scrollWidth > mobileCheck.overflow.innerWidth) {
          overflows.push({
            theme,
            route: mobileRoute,
            viewport: '390x844',
            scrollWidth: mobileCheck.overflow.scrollWidth,
            innerWidth: mobileCheck.overflow.innerWidth,
          });
        }
        mobileColumnChecks.push({
          theme,
          route: mobileRoute,
          viewport: '390x844',
          coreConceptWidth: mobileCheck.coreConceptWidth,
          passed: mobileCheck.coreConceptWidth >= 260,
        });
      }

      // Keyboard shortcut checks (ArrowRight, Space) on visualizers & workspace
      for (const shortcutRoute of [
        '/visualize/postgresql',
        '/visualize/bubble-sort',
        '/visualize/stack-queue-linked-list',
        '/workspace?course=python&lesson=py-7',
      ]) {
        activeContextLabel = `${theme} shortcuts ${shortcutRoute}`;
        await page.setViewportSize({ width: 1280, height: 800 });
        await page.goto(`${BASE_URL}${shortcutRoute}`, { waitUntil: 'domcontentloaded' });
        await page.waitForFunction(() => document.body.innerText.trim().length > 20);
        await page.waitForTimeout(250);

        const getStepText = () =>
          page.evaluate(() => {
            const m = document.body.innerText.match(/Step\s+\d+\s*(?:of|\/)\s*\d+/i);
            return m ? m[0] : null;
          });

        const before = await getStepText();
        await page.keyboard.press('ArrowRight');
        await page.waitForTimeout(200);
        const afterArrowRight = await getStepText();

        await page.keyboard.press('Space');
        await page.waitForTimeout(300);
        const afterSpace = await getStepText();
        // Pause if Space started playback
        await page.keyboard.press('Space');

        shortcutResults.push({
          theme,
          route: shortcutRoute,
          before,
          afterArrowRight,
          afterSpace,
          stepChangedOnArrowRight: Boolean(before && afterArrowRight && before !== afterArrowRight),
        });
      }

      // Release-hardening interactive checks:
      // 1) Unified drawer open/close on '/' and '/practice'
      for (const drawerRoute of ['/', '/practice']) {
        activeContextLabel = `${theme} drawer ${drawerRoute}`;
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto(`${BASE_URL}${drawerRoute}`, { waitUntil: 'domcontentloaded' });
        await page.waitForFunction(() => document.body.innerText.trim().length > 20);
        const menuBtn = page.locator('button[aria-label*="menu" i], button[aria-label*="navigation" i]').first();
        if (await menuBtn.count()) {
          await menuBtn.click();
          await page.waitForTimeout(150);
          await page.keyboard.press('Escape');
          await page.waitForTimeout(150);
        }
        totalChecks += 1;
      }

      // 2) Compare Race (2x) on /visualize/bubble-sort at 390x844 mobile
      {
        const raceRoute = '/visualize/bubble-sort';
        activeContextLabel = `${theme} race ${raceRoute} @ 390x844`;
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto(`${BASE_URL}${raceRoute}`, { waitUntil: 'domcontentloaded' });
        await page.waitForFunction(() => document.body.innerText.trim().length > 20);
        const raceBtn = page.getByRole('button', { name: /Compare Race/i }).first();
        if (await raceBtn.count()) {
          await raceBtn.click();
          await page.waitForTimeout(200);
        }
        const raceOverflow = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));
        totalChecks += 1;
        if (raceOverflow.scrollWidth > raceOverflow.innerWidth) {
          overflows.push({
            theme,
            route: `${raceRoute} (race-2x)`,
            viewport: '390x844',
            scrollWidth: raceOverflow.scrollWidth,
            innerWidth: raceOverflow.innerWidth,
          });
        }
      }

      // 3) Start & exit Timed Sprint on /practice with 0 console errors
      {
        const practiceRoute = '/practice';
        activeContextLabel = `${theme} timed-sprint ${practiceRoute}`;
        await page.setViewportSize({ width: 1440, height: 900 });
        await page.goto(`${BASE_URL}${practiceRoute}`, { waitUntil: 'domcontentloaded' });
        await page.waitForFunction(() => document.body.innerText.trim().length > 20);
        const sprintBtn = page.getByRole('button', { name: /Timed Sprint/i }).first();
        if (await sprintBtn.count()) {
          await sprintBtn.click();
          await page.waitForTimeout(150);
          const exitBtn = page.getByRole('button', { name: /Exit Sprint|Standard Practice/i }).first();
          if (await exitBtn.count()) {
            await exitBtn.click();
            await page.waitForTimeout(150);
          }
        }
        totalChecks += 1;
      }

      await context.close();
    }
  } finally {
    await browser.close();
  }

  const summary = {
    baseUrl: BASE_URL,
    totalViewportChecks: totalChecks,
    overflowCount: overflows.length,
    overflows,
    mobileColumnChecks,
    consoleErrorCount: consoleErrors.length,
    consoleErrors,
    pageErrorCount: pageErrors.length,
    pageErrors,
    shortcutResults,
  };

  console.log(JSON.stringify(summary, null, 2));

  const failedMobileColumns = mobileColumnChecks.filter(c => !c.passed);
  if (overflows.length > 0 || failedMobileColumns.length > 0 || consoleErrors.length > 0 || pageErrors.length > 0) {
    process.exitCode = 1;
  }
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
