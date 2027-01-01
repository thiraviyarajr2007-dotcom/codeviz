#!/usr/bin/env node
/**
 * Module 1 verification gate for CodeViz `/`.
 *
 * Covers the Landing Page, UnifiedNavShell (top bar + drawer), CommandPalette (Ctrl+K),
 * ThemeToggle and SiteFooter across viewport × theme combinations:
 *
 *   - console/page/network health, CLS, horizontal overflow
 *   - tap targets (>= 40x40 on mobile), pointer pill collisions in the Hero stepper
 *   - WCAG 2.2 AA contrast (axe + explicit checks for SVG labels and the brand logo)
 *   - keyboard: Hero stepper (ArrowRight/ArrowLeft/Space), Replay intro reset, Ctrl+K
 *   - demo/prototype leaks, dynamic copyright, internal link resolution, grid orphans
 *
 * Usage:
 *   PREVIEW_URL=http://127.0.0.1:4173 node scripts/verify-module1.mjs
 *
 * Optional env:
 *   M1_ONLY=390x844      run a single viewport (substring match)
 *   M1_THEMES=light,dark restrict themes
 *   M1_SHOTS_DIR=path    write first-load filmstrip screenshots (PNG) for visual review
 *
 * Exit code is non-zero when any check fails.
 */
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const BASE_URL = process.env.PREVIEW_URL || 'http://127.0.0.1:4173';
const ONLY = process.env.M1_ONLY || '';
const THEMES = (process.env.M1_THEMES || 'light,dark').split(',').filter(Boolean);
const SHOTS_DIR = process.env.M1_SHOTS_DIR || '';
const MOBILE_VIEWPORT = '390x844';
const TAP_MIN = 40;
const TAP_MIN_DESKTOP = 24;

const VIEWPORTS = [
  { name: '1440x900', width: 1440, height: 900 },
  { name: '768x1024', width: 768, height: 1024 },
  { name: '390x844', width: 390, height: 844 },
].filter((vp) => !ONLY || vp.name.includes(ONLY));

if (SHOTS_DIR && !fs.existsSync(SHOTS_DIR)) fs.mkdirSync(SHOTS_DIR, { recursive: true });

const results = [];
const record = (id, scope, status, detail = '') => {
  results.push({ id, scope, status, detail });
  const tag = { PASS: 'PASS', FAIL: 'FAIL', WARN: 'WARN', INFO: 'INFO' }[status] || status;
  console.log(`${tag.padEnd(4)} ${id.padEnd(9)} ${scope.padEnd(16)} ${detail}`);
};

const round = (n, d = 2) => Math.round(n * 10 ** d) / 10 ** d;
const describe = (el) => {
  const label = (el.getAttribute('aria-label') || el.textContent || el.getAttribute('href') || '').replace(/\s+/g, ' ').trim().slice(0, 40);
  return `${el.tagName.toLowerCase()}${label ? ` "${label}"` : ''}`;
};

/* ---------- colour maths (Node side) ---------- */
const luminance = ([r, g, b]) => {
  const f = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const ratio = (a, b) => {
  const la = luminance(a);
  const lb = luminance(b);
  const [hi, lo] = la > lb ? [la, lb] : [lb, la];
  return (hi + 0.05) / (lo + 0.05);
};
const minRatio = (colors, bg) => Math.min(...colors.map((c) => ratio(c, bg)));

/* ---------- page-side helpers ---------- */
// Resolves the effective text colour and the composited background behind an element.
const effectiveColors = (el) => {
  const parse = (s) => {
    const m = s && s.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const p = m[1].split(/[,\s/]+/).filter(Boolean).map(Number);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  };
  let fg = parse(getComputedStyle(el).color) || { r: 0, g: 0, b: 0, a: 1 };
  let opacity = 1;
  let bg = null;
  let node = el;
  while (node && node.nodeType === 1) {
    const s = getComputedStyle(node);
    opacity *= Number(s.opacity);
    const c = parse(s.backgroundColor);
    if (c && c.a > 0) {
      if (!bg) bg = c;
      else {
        // ancestor layer sits behind what we have collected so far
        bg = {
          r: bg.r * bg.a + c.r * c.a * (1 - bg.a),
          g: bg.g * bg.a + c.g * c.a * (1 - bg.a),
          b: bg.b * bg.a + c.b * c.a * (1 - bg.a),
          a: bg.a + c.a * (1 - bg.a),
        };
      }
      if (bg.a >= 0.999) break;
    }
    node = node.parentElement;
  }
  if (!bg) bg = { r: 255, g: 255, b: 255, a: 1 };
  if (bg.a < 1) bg = { r: bg.r * bg.a + 255 * (1 - bg.a), g: bg.g * bg.a + 255 * (1 - bg.a), b: bg.b * bg.a + 255 * (1 - bg.a), a: 1 };
  if (fg.a < 1) fg = { r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a), a: 1 };
  if (opacity < 1) fg = { r: fg.r * opacity + bg.r * (1 - opacity), g: fg.g * opacity + bg.g * (1 - opacity), b: fg.b * opacity + bg.b * (1 - opacity), a: 1 };
  return { fg: [fg.r, fg.g, fg.b], bg: [bg.r, bg.g, bg.b], opacity };
};

const visibleControls = () => {
  const selector = 'a[href], button, input, select, textarea, [role="button"], [role="link"], summary';
  return Array.from(document.querySelectorAll(selector))
    .map((el) => {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      const hidden =
        cs.display === 'none' ||
        cs.visibility === 'hidden' ||
        r.width === 0 ||
        r.height === 0 ||
        el.classList.contains('sr-only') ||
        Boolean(el.closest('.sr-only, [aria-hidden="true"]'));
      if (hidden) return null;
      return { w: r.width, h: r.height, label: (el.getAttribute('aria-label') || el.textContent || el.getAttribute('href') || '').replace(/\s+/g, ' ').trim().slice(0, 40) };
    })
    .filter(Boolean);
};

const rowLayout = (selector) => {
  const grid = document.querySelector(selector);
  if (!grid) return { gridWidth: 0, rows: [] };
  const gr = grid.getBoundingClientRect();
  const rows = [];
  for (const kid of grid.children) {
    const r = kid.getBoundingClientRect();
    const row = rows.find((x) => Math.abs(x.top - r.top) < 3);
    if (row) row.widths.push(r.width);
    else rows.push({ top: r.top, widths: [r.width] });
  }
  rows.sort((a, b) => a.top - b.top);
  return { gridWidth: gr.width, rows: rows.map((r) => ({ count: r.widths.length, widths: r.widths })) };
};

const pointerPills = () =>
  Array.from(document.querySelectorAll('section.cv6-binary .cv6-array-pointer > span')).map((el) => {
    const r = el.getBoundingClientRect();
    return { x1: r.left, x2: r.right, y1: r.top, y2: r.bottom, text: el.textContent.trim() };
  });

const decodeHistogram = async (b64) => {
  const img = new Image();
  img.src = `data:image/png;base64,${b64}`;
  await img.decode();
  const c = document.createElement('canvas');
  c.width = img.width;
  c.height = img.height;
  const ctx = c.getContext('2d');
  ctx.drawImage(img, 0, 0);
  const d = ctx.getImageData(0, 0, c.width, c.height).data;
  const hist = new Map();
  for (let i = 0; i < d.length; i += 4) {
    const k = `${d[i]},${d[i + 1]},${d[i + 2]}`;
    hist.set(k, (hist.get(k) || 0) + 1);
  }
  return {
    width: c.width,
    height: c.height,
    total: c.width * c.height,
    hist: [...hist.entries()].map(([k, n]) => ({ color: k.split(',').map(Number), n })).sort((a, b) => b.n - a.n),
  };
};

const regionHistogram = async (page, clip) => {
  const vp = page.viewportSize();
  const x1 = Math.max(0, clip.x);
  const y1 = Math.max(0, clip.y);
  const x2 = Math.min(vp.width, clip.x + clip.width);
  const y2 = Math.min(vp.height, clip.y + clip.height);
  if (x2 - x1 < 2 || y2 - y1 < 2) return null;
  const buf = await page.screenshot({ clip: { x: x1, y: y1, width: x2 - x1, height: y2 - y1 } });
  return page.evaluate(decodeHistogram, buf.toString('base64'));
};

const clampClip = (box, pad = 1) => ({
  x: Math.max(0, box.x - pad),
  y: Math.max(0, box.y - pad),
  width: box.width + pad * 2,
  height: box.height + pad * 2,
});

async function launchBrowser() {
  const localMsPlaywright = path.join(process.env.LOCALAPPDATA || '', 'ms-playwright');
  if (fs.existsSync(localMsPlaywright)) {
    const dirs = fs.readdirSync(localMsPlaywright).filter((d) => d.startsWith('chromium-')).sort().reverse();
    for (const d of dirs) {
      const candidate = path.join(localMsPlaywright, d, 'chrome-win64', 'chrome.exe');
      if (fs.existsSync(candidate)) return chromium.launch({ headless: true, executablePath: candidate });
    }
  }
  return chromium.launch({ headless: true });
}

const waitForLanding = async (page) => {
  await page.waitForSelector('section.cv6-binary', { state: 'visible', timeout: 20000 });
  await page.waitForSelector('#interactive-labs .cv6-lab', { state: 'visible', timeout: 20000 });
  await page.waitForFunction(() => document.querySelectorAll('#interactive-labs .cv6-lab').length >= 9, null, { timeout: 20000 });
  await page.waitForFunction(() => document.body.innerText.trim().length > 200, null, { timeout: 20000 });
};

const stepChip = (page) => page.locator('section.cv6-binary .cv6-binary-top .cv6-chip').innerText();

async function makeContext(browser, theme, viewport, { deviceScaleFactor = 1, freshSession = false } = {}) {
  const context = await browser.newContext({ viewport, deviceScaleFactor, colorScheme: theme });
  await context.addInitScript(
    ({ mode, fresh }) => {
      try {
        window.localStorage.setItem('codeviz.theme', mode);
        if (fresh) window.sessionStorage.removeItem('codeviz.landing.intro.seen.v1');
      } catch {
        /* storage restrictions */
      }
      window.__cls = 0;
      window.__shifts = [];
      try {
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (entry.hadRecentInput) continue;
            window.__cls += entry.value;
            window.__shifts.push({
              value: entry.value,
              sources: (entry.sources || []).map((s) => ({
                node: s.node ? `${s.node.tagName}.${String(s.node.className || '').slice(0, 60)}` : '?',
                prev: s.previousRect ? [s.previousRect.x, s.previousRect.y, s.previousRect.width, s.previousRect.height] : null,
                cur: s.currentRect ? [s.currentRect.x, s.currentRect.y, s.currentRect.width, s.currentRect.height] : null,
              })),
            });
          }
        }).observe({ type: 'layout-shift', buffered: true });
      } catch {
        /* unsupported */
      }
    },
    { mode: theme, fresh: freshSession }
  );
  return context;
}

function attachHealth(page, bucket) {
  const state = { scope: 'init' };
  page.on('console', (msg) => {
    if (msg.type() === 'error') bucket.consoleErrors.push({ scope: state.scope, text: msg.text().slice(0, 300) });
  });
  page.on('pageerror', (err) => bucket.pageErrors.push({ scope: state.scope, text: String(err.message).slice(0, 300) }));
  page.on('requestfailed', (req) => bucket.failedRequests.push({ scope: state.scope, url: req.url(), error: req.failure()?.errorText }));
  page.on('response', (res) => {
    if (res.status() >= 400) bucket.failedRequests.push({ scope: state.scope, url: res.url(), error: `HTTP ${res.status()}` });
  });
  page.on('dialog', (d) => {
    bucket.dialogs.push({ scope: state.scope, message: d.message() });
    d.dismiss().catch(() => {});
  });
  return (scope) => {
    state.scope = scope;
  };
}

/* ---------- per-combination checks ---------- */
async function runCombo(browser, theme, vp) {
  const scope = `${vp.name} ${theme}`;
  const combo = `${vp.name}-${theme}`;
  const bucket = { consoleErrors: [], pageErrors: [], failedRequests: [], dialogs: [] };
  const context = await makeContext(browser, theme, vp, { deviceScaleFactor: 2 });
  const page = await context.newPage();
  page.setDefaultTimeout(20000);
  const setScope = attachHealth(page, bucket);

  try {
    await page.goto(`${BASE_URL}/`, { waitUntil: 'load' });
    await waitForLanding(page);
    await page.waitForSelector('.cv6-intro-ribbon[data-intro-phase="settled"]', { timeout: 10000 });
    await page.waitForTimeout(400);
    const isMobile = vp.name === MOBILE_VIEWPORT;
    const minTap = isMobile ? TAP_MIN : TAP_MIN_DESKTOP;

    // --- 1. health: console / page / network -------------------------------------------
    setScope('health');
    const sameOriginFailures = bucket.failedRequests.filter((f) => f.url.startsWith(BASE_URL));
    const externalFailures = bucket.failedRequests.filter((f) => !f.url.startsWith(BASE_URL));
    record('console', scope, bucket.consoleErrors.length === 0 ? 'PASS' : 'FAIL', `${bucket.consoleErrors.length} console.error${bucket.consoleErrors.length ? `: ${JSON.stringify(bucket.consoleErrors.slice(0, 3))}` : ''}`);
    record('pageerror', scope, bucket.pageErrors.length === 0 ? 'PASS' : 'FAIL', `${bucket.pageErrors.length} pageerror${bucket.pageErrors.length ? `: ${JSON.stringify(bucket.pageErrors.slice(0, 3))}` : ''}`);
    record('network', scope, sameOriginFailures.length === 0 ? 'PASS' : 'FAIL', `${sameOriginFailures.length} same-origin failed requests${sameOriginFailures.length ? `: ${JSON.stringify(sameOriginFailures.slice(0, 3))}` : ''}`);
    if (externalFailures.length) record('network-ext', scope, 'WARN', `${externalFailures.length} third-party request(s) failed: ${JSON.stringify(externalFailures.slice(0, 3))}`);

    // --- 2. CLS + overflow ---------------------------------------------------------------
    const metrics = await page.evaluate(() => ({
      cls: window.__cls,
      shifts: (window.__shifts || []).sort((a, b) => b.value - a.value).slice(0, 3),
      scrollWidth: document.documentElement.scrollWidth,
      bodyScrollWidth: document.body.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    record(
      'cls',
      scope,
      metrics.cls < 0.1 ? 'PASS' : 'FAIL',
      `CLS=${metrics.cls.toFixed(4)}${metrics.cls >= 0.1 ? ` top shifts: ${metrics.shifts.map((s) => `${round(s.value, 3)} <- ${s.sources.map((x) => `${x.node} ${JSON.stringify(x.prev)}->${JSON.stringify(x.cur)}`).join(' + ') || 'no source'}`).join(' | ')}` : ''}`
    );
    record('overflow', scope, metrics.scrollWidth <= metrics.innerWidth && metrics.bodyScrollWidth <= metrics.innerWidth ? 'PASS' : 'FAIL', `scrollWidth=${metrics.scrollWidth} innerWidth=${metrics.innerWidth}`);

    // --- 3. tap targets -----------------------------------------------------------------
    setScope('tap-targets');
    const controls = await page.evaluate(visibleControls);
    const small = controls.filter((c) => c.w < minTap - 0.5 || c.h < minTap - 0.5);
    record('tap', scope, small.length === 0 ? 'PASS' : isMobile ? 'FAIL' : 'WARN', `${controls.length} controls, ${small.length} below ${minTap}px${small.length ? `: ${small.map((c) => `${c.label} ${round(c.w, 1)}x${round(c.h, 1)}`).slice(0, 6).join('; ')}` : ''}`);

    // --- 4. pointer pills on every stepper step -----------------------------------------
    setScope('pointer-pills');
    const steps = Number((await stepChip(page)).match(/of\s+(\d+)/)?.[1] || 0);
    const pillReport = [];
    let pillFail = '';
    const next = page.getByRole('button', { name: 'Next Step' });
    for (let i = 0; i < steps; i += 1) {
      const pills = await page.evaluate(pointerPills);
      const panel = await page.locator('section.cv6-binary').boundingBox();
      let minGap = Infinity;
      for (let a = 0; a < pills.length; a += 1) {
        for (let b = a + 1; b < pills.length; b += 1) {
          const p = pills[a];
          const q = pills[b];
          const overlapX = Math.min(p.x2, q.x2) - Math.max(p.x1, q.x1);
          const overlapY = Math.min(p.y2, q.y2) - Math.max(p.y1, q.y1);
          if (overlapX > -0.5 && overlapY > -0.5) minGap = Math.min(minGap, -Math.min(overlapX, overlapY));
          else if (overlapY > 0) minGap = Math.min(minGap, -overlapX);
        }
        const pill = pills[a];
        if (pill.x1 < panel.x - 0.5 || pill.x2 > panel.x + panel.width + 0.5) pillFail ||= `step ${i + 1}: "${pill.text}" escapes the stepper panel`;
      }
      if (minGap < 0 && minGap > -Infinity) pillFail ||= `step ${i + 1}: pills overlap by ${round(-minGap, 1)}px`;
      pillReport.push(`s${i + 1}:${pills.map((p) => p.text).join('+') || '-'}`);
      if (i < steps - 1) await next.click();
    }
    record('pills', scope, pillFail ? 'FAIL' : 'PASS', pillFail || `${steps} steps, no overlap (${pillReport.join(' ')})`);

    // --- 5. grid orphans ----------------------------------------------------------------
    setScope('grids');
    const labGrid = await page.evaluate(rowLayout, '#interactive-labs .grid');
    const courseGrid = await page.evaluate(rowLayout, '.cv6-course-grid');
    const orphan = (g) => {
      const counts = g.rows.map((r) => r.count);
      if (g.rows.length < 2) return '';
      const max = Math.max(...counts);
      if (counts.slice(0, -1).some((c) => c !== max)) return `ragged row counts ${counts.join('/')}`;
      const last = g.rows[g.rows.length - 1];
      if (last.count === 1 && max > 1 && last.widths[0] < g.gridWidth * 0.9) return `last row stranded (${counts.join('/')}), width ${round(last.widths[0])}/${round(g.gridWidth)}`;
      return '';
    };
    const labOrphan = orphan(labGrid);
    const courseOrphan = orphan(courseGrid);
    record('lab-grid', scope, labOrphan ? 'FAIL' : 'PASS', labOrphan || `rows ${labGrid.rows.map((r) => r.count).join('/')}`);
    record('course-grid', scope, courseOrphan ? 'FAIL' : 'PASS', courseOrphan || `rows ${courseGrid.rows.map((r) => r.count).join('/')}`);

    // --- 6. contrast: explicit elements --------------------------------------------------
    setScope('contrast');
    const explicit = [
      ['Dashboard', 'header a[href="/dashboard"]'],
      ['Practice Quiz', 'main a[href="/practice"]'],
      ['Search Ctrl+K', 'header button[aria-label="Search (Ctrl+K)"]'],
      ['Replay intro', 'button[aria-label^="Replay intro"]'],
      ['Theme toggle', 'header button[aria-label^="Switch to"]'],
      ['Start Learning Free', 'a[href="/courses"]:has-text("Start Learning Free")'],
      ['Footer copyright', 'footer span:has-text("CodeViz")'],
      ['Footer link', 'footer a[href="/courses/dsa"]'],
      ['Footer heading', 'footer h3'],
      ['Hero status pill', '.cv6-intro-status-pill'],
      ['Step chip', 'section.cv6-binary .cv6-binary-top .cv6-chip'],
      ['Callout', 'section.cv6-binary .cv6-callout'],
    ];
    for (const [name, selector] of explicit) {
      const loc = page.locator(selector).first();
      if (!(await loc.count())) {
        record('contrast', scope, 'INFO', `${name}: not rendered at this width`);
        continue;
      }
      const { fg, bg } = await loc.evaluate(effectiveColors);
      const r = ratio(fg, bg);
      record('contrast', scope, r >= 4.5 ? 'PASS' : 'FAIL', `${name}: ${round(r)}:1 (fg rgb(${fg.join(', ')}) bg rgb(${bg.join(', ')}))`);
    }
    // Brand button text must be pure white in both themes.
    const brandButtons = await page.evaluate(() =>
      ['header a[href="/dashboard"]', 'main a[href="/practice"]'].map((s) => {
        const el = document.querySelector(s);
        if (!el) return null;
        const cs = getComputedStyle(el);
        return { color: cs.color, bg: cs.backgroundColor };
      })
    );
    const notWhite = brandButtons.filter((b) => b && b.color !== 'rgb(255, 255, 255)');
    record('brand-text', scope, notWhite.length === 0 ? 'PASS' : 'FAIL', notWhite.length ? `non-white text: ${JSON.stringify(notWhite)}` : `Dashboard & Practice Quiz text ${brandButtons[0]?.color} on ${brandButtons[0]?.bg}`);

    // --- 7. contrast: SVG labels --------------------------------------------------------
    setScope('svg-text');
    const svgTexts = page.locator('svg.cv6-diagram text');
    const svgCount = await svgTexts.count();
    const svgFails = [];
    let svgChecked = 0;
    for (let i = 0; i < svgCount; i += 1) {
      const t = svgTexts.nth(i);
      if (!(await t.isVisible())) continue;
      await t.scrollIntoViewIfNeeded();
      await page.waitForTimeout(40);
      const box = await t.boundingBox();
      if (!box || box.width < 1 || box.height < 1) continue;
      const fill = await t.evaluate((el) => getComputedStyle(el).fill);
      await t.evaluate((el) => {
        el.style.visibility = 'hidden';
      });
      const hist = await regionHistogram(page, clampClip(box));
      await t.evaluate((el) => {
        el.style.visibility = '';
      });
      const bg = hist?.hist[0]?.color;
      if (!bg) continue;
      const m = fill.match(/rgba?\(([^)]+)\)/);
      if (!m) continue;
      const fg = m[1].split(/[,\s/]+/).map(Number);
      const r = ratio(fg, bg);
      svgChecked += 1;
      if (r < 4.5) {
        const label = await t.evaluate((el) => {
          const svg = el.ownerSVGElement;
          const where = el.closest('.cv6-lab') ? 'lab' : el.closest('.cv6-course') ? 'course' : 'other';
          return `${svg?.getAttribute('aria-label')} (${where}) "${el.textContent}"`;
        });
        svgFails.push(`${label} ${round(r)}:1`);
      }
    }
    record('svg-text', scope, svgFails.length === 0 ? 'PASS' : 'FAIL', svgFails.length ? `${svgFails.length}/${svgChecked} labels below 4.5:1: ${svgFails.join('; ')}` : `${svgChecked} SVG labels >= 4.5:1`);

    // --- 8. brand logo: no box/halo + ink contrast (pixel sampling) ----------------------
    setScope('logo');
    const logo = page.locator('header a[aria-label="CodeViz Home"] img');
    const logoBox = await logo.boundingBox();
    // Sample the header surface at the same vertical positions as the logo corners (the glass
    // header is translucent, so the backdrop varies vertically — same-row samples cancel it out).
    const corners = [];
    let bgColor = [255, 255, 255];
    for (const [dx, dy] of [
      [0, 0],
      [1, 0],
      [0, 1],
      [1, 1],
    ]) {
      const cornerY = logoBox.y + dy * (logoBox.height - 6);
      const h = await regionHistogram(page, { x: logoBox.x + dx * (logoBox.width - 6), y: cornerY, width: 6, height: 6 });
      if (!h) continue;
      const bgRow = await regionHistogram(page, { x: Math.min(page.viewportSize().width - 8, logoBox.x + logoBox.width + 6), y: cornerY, width: 6, height: 4 });
      if (!bgRow) continue;
      if (dy === 0) bgColor = bgRow.hist[0].color;
      corners.push(ratio(h.hist[0].color, bgRow.hist[0].color));
    }
    const ink = await regionHistogram(page, logoBox);
    const inkRatios = ink.hist.map((h) => ({ r: ratio(h.color, bgColor), n: h.n }));
    const maxInk = Math.max(...inkRatios.map((x) => x.r));
    const inkPixels = inkRatios.filter((x) => x.r >= 3).reduce((s, x) => s + x.n, 0);
    const worstCorner = corners.length ? Math.max(...corners) : 1;
    record('logo-box', scope, worstCorner < 1.15 ? 'PASS' : 'FAIL', `logo corners vs header bg max ${round(worstCorner)}:1${worstCorner >= 1.15 ? ' (opaque box / halo)' : ''}`);
    record('logo-ink', scope, maxInk >= 3 && inkPixels > ink.total * 0.02 ? 'PASS' : 'FAIL', `ink ${round(maxInk)}:1 vs header, ${((inkPixels / ink.total) * 100).toFixed(1)}% ink pixels >= 3:1`);

    // --- 9. axe WCAG 2.2 AA sweep --------------------------------------------------------
    setScope('axe');
    const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze();
    const contrastViolations = axe.violations.filter((v) => v.id === 'color-contrast');
    const contrastNodes = contrastViolations.flatMap((v) => v.nodes);
    record('axe-contrast', scope, contrastNodes.length === 0 ? 'PASS' : 'FAIL', contrastNodes.length ? `${contrastNodes.length} node(s): ${contrastNodes.slice(0, 5).map((n) => `${n.target.join(' ')} -> ${(n.failureSummary || '').split('\n')[1] || ''}`.slice(0, 160)).join(' | ')}` : 'no color-contrast violations');
    const other = axe.violations.filter((v) => v.id !== 'color-contrast');
    if (other.length) record('axe-other', scope, 'INFO', other.map((v) => `${v.id}(${v.nodes.length})`).join(', '));

    // --- 10. content: leaks, copyright, icons, diagram uniqueness -----------------------
    setScope('content');
    const bodyText = await page.evaluate(() => document.body.innerText);
    const leaks = bodyText.match(/Aarav|Local Demo|Demo Session|Demo Mode/gi) || [];
    record('leaks', scope, leaks.length === 0 ? 'PASS' : 'FAIL', leaks.length ? `found ${[...new Set(leaks)].join(', ')}` : 'no demo/prototype strings on /');
    const year = new Date().getFullYear();
    const footerText = await page.locator('footer').first().innerText();
    record('copyright', scope, footerText.includes(`© ${year} CodeViz`) ? 'PASS' : 'FAIL', footerText.match(/©.*$/m)?.[0]?.trim() || 'missing');

    const iconSignatures = await page.evaluate(() =>
      Array.from(document.querySelectorAll('.cv6-course .cv6-course-title')).map((title) => {
        const svg = title.querySelector('svg');
        return svg ? Array.from(svg.querySelectorAll('path')).map((p) => p.getAttribute('d')).join('|') : 'img';
      })
    );
    const uniqueIcons = new Set(iconSignatures);
    record('track-icons', scope, uniqueIcons.size === iconSignatures.length && iconSignatures.length === 5 ? 'PASS' : 'FAIL', `${uniqueIcons.size} unique icons across ${iconSignatures.length} tracks`);

    const diagramSignature = (label) => page.evaluate((l) => {
      const svg = document.querySelector(`svg[aria-label="${l} educational diagram"]`);
      return svg ? Array.from(svg.querySelectorAll('path,rect,circle,line')).map((n) => `${n.tagName}${n.getAttribute('d') || ''}${n.getAttribute('x') || ''}`).join('|') : '';
    }, label);
    const tracesSig = await diagramSignature('traces');
    const treeSig = await diagramSignature('tree');
    record('traces-svg', scope, tracesSig && tracesSig !== treeSig ? 'PASS' : 'FAIL', tracesSig ? `unique Computed Traces illustration (${tracesSig.split('|').length} shapes)` : 'missing traces diagram');

    const fontLink = await page.evaluate(() => Array.from(document.querySelectorAll('link[href*="Material+Symbols"]')).map((l) => l.href).join(' '));
    record('icon-font', scope, /display=block/.test(fontLink) ? 'PASS' : 'FAIL', fontLink ? (/display=block/.test(fontLink) ? 'Material Symbols requested with display=block' : `display=block missing in ${fontLink}`) : 'Material Symbols stylesheet not found');

    // --- 11. Hero stepper keyboard -------------------------------------------------------
    setScope('keyboard');
    await page.locator('section.cv6-binary').scrollIntoViewIfNeeded();
    const stepper = page.locator('section.cv6-binary');
    const tabindex = await stepper.getAttribute('tabindex');
    await page.getByRole('button', { name: 'First step' }).click();
    await stepper.focus();
    const total = steps;
    const s0 = await stepChip(page);
    await page.keyboard.press('ArrowRight');
    const s1 = await stepChip(page);
    await page.keyboard.press('ArrowRight');
    const s2 = await stepChip(page);
    await page.keyboard.press('ArrowLeft');
    const s3 = await stepChip(page);
    await page.keyboard.press('Space');
    const playing = await page.getByRole('button', { name: 'Pause', exact: true }).count();
    await page.keyboard.press('Space');
    const paused = await page.getByRole('button', { name: 'Play', exact: true }).count();
    const keysOk = tabindex === '0' && s0 === `Step 1 of ${total}` && s1 === `Step 2 of ${total}` && s2 === `Step 3 of ${total}` && s3 === `Step 2 of ${total}` && playing === 1 && paused === 1;
    record('keyboard', scope, keysOk ? 'PASS' : 'FAIL', `tabindex=${tabindex}; ${s0} -> ${s1} -> ${s2} -> ${s3}; Space pause=${playing} play=${paused}`);
    const focusOutline = await stepper.evaluate((el) => {
      el.focus();
      const cs = getComputedStyle(el);
      return { style: cs.outlineStyle, width: cs.outlineWidth };
    });
    record('focus-ring', scope, focusOutline.style !== 'none' && parseFloat(focusOutline.width) >= 2 ? 'PASS' : 'FAIL', `stepper focus-visible outline ${focusOutline.style} ${focusOutline.width}`);
    // Keys must be ignored while a modal (drawer / palette) is open.
    await page.getByRole('button', { name: 'Open navigation menu' }).click();
    await page.waitForSelector('#unified-nav-drawer');
    const beforeGuard = await stepChip(page);
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(80);
    const afterGuard = await stepChip(page);

    // --- 12. drawer theme toggle alignment -----------------------------------------------
    setScope('drawer');
    const align = await page.evaluate(() => {
      const drawer = document.querySelector('#unified-nav-drawer');
      const measure = (el) => {
        const r = el.getBoundingClientRect();
        const icon = el.querySelector('.material-symbols-outlined')?.getBoundingClientRect();
        return { left: r.left, width: r.width, iconOffset: icon ? icon.left - r.left : null };
      };
      const links = Array.from(drawer.querySelectorAll('nav a')).map(measure);
      const toggle = measure(drawer.querySelector('button[aria-label^="Switch to"]'));
      return { links, toggle };
    });
    const linkOffsets = align.links.map((l) => round(l.iconOffset, 1));
    const linkWidths = align.links.map((l) => round(l.width, 1));
    const toggleOk =
      align.toggle.iconOffset !== null &&
      linkOffsets.every((o) => Math.abs(o - align.toggle.iconOffset) <= 1) &&
      linkWidths.every((w) => Math.abs(w - align.toggle.width) <= 1);
    record('drawer-toggle', scope, toggleOk && afterGuard === beforeGuard ? 'PASS' : 'FAIL', `toggle icon offset ${round(align.toggle.iconOffset, 1)}px / width ${round(align.toggle.width, 1)}px vs links ${linkOffsets[0]}px / ${linkWidths[0]}px; ArrowRight guarded while open: ${afterGuard === beforeGuard}`);
    await page.keyboard.press('Escape');
    await page.waitForSelector('#unified-nav-drawer', { state: 'detached' });

    // --- 13. Replay intro resets to step 1 ------------------------------------------------
    setScope('replay');
    await stepper.focus();
    await page.getByRole('button', { name: 'Final step' }).click();
    const atEnd = await stepChip(page);
    await page.getByRole('button', { name: 'Replay intro — opening hero sequence' }).click();
    const justAfter = await stepChip(page);
    const phaseAfter = await page.locator('.cv6-intro-ribbon').getAttribute('data-intro-phase');
    await page.waitForSelector('.cv6-intro-ribbon[data-intro-phase="settled"]', { timeout: 6000 });
    await page.waitForTimeout(150);
    const chipValues = await page.evaluate(() => Array.from(document.querySelectorAll('section.cv6-binary .cv6-variable-row .cv6-chip')).map((c) => c.textContent.trim()));
    const callout = await page.locator('section.cv6-binary .cv6-callout').innerText();
    const pillText = await page.locator('.cv6-intro-status-pill').innerText();
    const playAfterReplay = await page.getByRole('button', { name: 'Play', exact: true }).count();
    const replayOk =
      justAfter === `Step 1 of ${total}` && (await stepChip(page)) === `Step 1 of ${total}` && chipValues.join(' | ') === 'target = 23 | low = 0 | mid = 4 | high = 9' && /mid = \(0 \+ 9\) \/\/ 2 = 4; arr\[4\] = 16/.test(callout) && playAfterReplay === 1 && pillText === 'Live execution stage';
    record('replay', scope, replayOk ? 'PASS' : 'FAIL', `from "${atEnd}" -> "${justAfter}" (phase ${phaseAfter}); chips ${chipValues.join(' | ')}; callout "${callout.slice(0, 48)}"; status "${pillText}"`);

    // --- 14. Command palette --------------------------------------------------------------
    setScope('palette');
    await page.evaluate(() => window.scrollTo({ top: 600, left: 0, behavior: 'instant' }));
    await page.waitForTimeout(250);
    const scrollBefore = await page.evaluate(() => window.scrollY);
    await page.keyboard.press('Control+k');
    const dialog = page.getByRole('dialog', { name: 'Global command palette' });
    await dialog.waitFor();
    await page.waitForTimeout(200);
    const scrollOpened = await page.evaluate(() => window.scrollY);
    const lockOpen = await page.evaluate(() => getComputedStyle(document.documentElement).overflow);
    record('palette-scroll', scope, Math.abs(scrollOpened - scrollBefore) <= 1 ? 'PASS' : 'FAIL', `scrollY ${scrollBefore} -> ${scrollOpened} on Ctrl+K (html overflow while open: ${lockOpen})`);
    const inputFocused = await page.evaluate(() => document.activeElement?.getAttribute('aria-label') || document.activeElement?.tagName);
    const input = page.getByRole('textbox', { name: /Search courses/i });
    await input.fill('sql');
    await page.waitForTimeout(120);
    const titles = await page.evaluate(() => Array.from(document.querySelectorAll('[role="option"]')).map((o) => o.querySelector('.text-sm')?.textContent?.trim()));
    const active = () => page.evaluate(() => [...document.querySelectorAll('[role="option"]')].findIndex((o) => o.getAttribute('aria-selected') === 'true'));
    const a0 = await active();
    record('palette-rank', scope, titles[0] === 'SQL Joins & PostgreSQL Internals' && a0 === 0 ? 'PASS' : 'FAIL', `"sql" -> ${titles.slice(0, 3).map((t) => `"${t}"`).join(', ')}; active=${a0}; input focused=${inputFocused}`);
    await page.keyboard.press('ArrowDown');
    await page.waitForTimeout(80);
    const a1 = await active();
    await page.keyboard.press('ArrowUp');
    await page.waitForTimeout(80);
    const a2 = await active();
    // Arrow keys must still work when focus is not inside the input, and must not scroll the page.
    const scrollAtArrows = await page.evaluate(() => window.scrollY);
    await page.evaluate(() => document.activeElement?.blur?.());
    await page.keyboard.press('ArrowDown');
    await page.waitForTimeout(80);
    const a3 = await active();
    const scrollAfterArrows = await page.evaluate(() => window.scrollY);
    record('palette-arrows', scope, a1 === 1 && a2 === 0 && a3 === 1 && Math.abs(scrollAfterArrows - scrollAtArrows) <= 1 ? 'PASS' : 'FAIL', `ArrowDown=${a1} ArrowUp=${a2} ArrowDown(blurred)=${a3}; page scroll during blurred ArrowDown: ${scrollAtArrows}->${scrollAfterArrows}`);
    // The hero stepper must not react while the palette is open.
    const stepBeforePalette = await stepChip(page);
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(60);
    const stepAfterPalette = await stepChip(page);
    // Last row fully visible once the list is scrolled to its end.
    const clip = await page.evaluate(() => {
      const ul = document.querySelector('[role="listbox"][aria-label="Command results"]');
      const panel = ul.parentElement;
      ul.scrollTop = ul.scrollHeight;
      const options = Array.from(ul.querySelectorAll('[role="option"]'));
      const last = options[options.length - 1].getBoundingClientRect();
      const u = ul.getBoundingClientRect();
      const p = panel.getBoundingClientRect();
      return { gapToList: last.bottom - u.bottom, gapToPanel: p.bottom - last.bottom, count: options.length, scrollable: ul.scrollHeight > ul.clientHeight };
    });
    record('palette-clip', scope, clip.gapToList <= 0.5 && clip.gapToPanel >= 4 ? 'PASS' : 'FAIL', `${clip.count} options, last row bottom ${round(-clip.gapToList, 1)}px inside list, ${round(clip.gapToPanel, 1)}px above panel edge`);
    // XSS probe
    await input.fill('<script>alert(1)</script>');
    await page.waitForTimeout(120);
    const probe = await page.evaluate(() => ({ options: document.querySelectorAll('[role="option"]').length, scripts: document.scripts.length, value: document.querySelector('[role="dialog"] input')?.value }));
    const xssOk = bucket.dialogs.length === 0 && probe.options === 0 && probe.value === '<script>alert(1)</script>';
    record('palette-xss', scope, xssOk ? 'PASS' : 'FAIL', `dialogs=${bucket.dialogs.length} options=${probe.options} value rendered as text=${probe.value === '<script>alert(1)</script>'}`);
    await page.keyboard.press('Escape');
    await dialog.waitFor({ state: 'detached' });
    await page.waitForTimeout(120);
    const lockClosed = await page.evaluate(() => getComputedStyle(document.documentElement).overflow);
    const scrollClosed = await page.evaluate(() => window.scrollY);
    // Navigate with ArrowDown + Enter
    await page.keyboard.press('Control+k');
    await dialog.waitFor();
    await page.waitForTimeout(150);
    await input.fill('sql');
    await page.waitForTimeout(120);
    await page.keyboard.press('ArrowDown');
    await page.waitForTimeout(60);
    await page.keyboard.press('Enter');
    await page.waitForURL(/\/visualize\/sql-joins/, { timeout: 10000 });
    await dialog.waitFor({ state: 'detached' });
    record(
      'palette-nav',
      scope,
      stepAfterPalette === stepBeforePalette && lockClosed === 'visible' && Math.abs(scrollClosed - scrollOpened) <= 1 ? 'PASS' : 'FAIL',
      `Escape restores overflow=${lockClosed}, scrollY ${scrollClosed} (kept vs ${scrollOpened} at open); stepper guarded (${stepBeforePalette}->${stepAfterPalette}); ArrowDown+Enter -> ${new URL(page.url()).pathname}`
    );
  } catch (err) {
    record('exception', scope, 'FAIL', String(err && err.message ? err.message : err).split('\n')[0].slice(0, 300));
  } finally {
    await context.close();
  }
}

/* ---------- first-load crispness (fresh session, intro plays) ---------- */
async function runFirstLoad(browser, theme, vpName) {
  const vp = VIEWPORTS.find((v) => v.name === vpName) || { name: vpName, width: Number(vpName.split('x')[0]), height: Number(vpName.split('x')[1]) };
  const scope = `${vp.name} ${theme}`;
  const context = await makeContext(browser, theme, vp, { freshSession: true });
  const page = await context.newPage();
  page.setDefaultTimeout(20000);
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  try {
    await page.goto(`${BASE_URL}/`, { waitUntil: 'commit' });
    await page.waitForSelector('section.cv6-binary', { state: 'attached' });
    const samples = [];
    const sample = async (label) => {
      const s = await page.evaluate(() => {
        const sel = ['h1', '.cv6-hero-copy > p', 'section.cv6-binary', '.cv6-playback', '.cv6-array > div', '.cv6-chip-lo', '.cv6-chip-mid', '.cv6-chip-hi', '.cv6-proof-strip li', '.cv6-hero-chip', '.cv6-actions'];
        const out = { minOpacity: 1, filters: [], iconsReady: false };
        for (const s of sel) {
          const el = document.querySelector(s);
          if (!el) continue;
          const cs = getComputedStyle(el);
          out.minOpacity = Math.min(out.minOpacity, Number(cs.opacity));
          if (cs.filter && cs.filter !== 'none') out.filters.push(`${s}:${cs.filter}`);
        }
        try {
          out.iconsReady = document.fonts.check('24px "Material Symbols Outlined"') && [...document.fonts].some((f) => /Material Symbols/.test(f.family));
        } catch {
          out.iconsReady = false;
        }
        return out;
      });
      samples.push({ label, ...s });
      if (SHOTS_DIR) await page.screenshot({ path: path.join(SHOTS_DIR, `first-load__${vp.name}__${theme}__${label}.png`) });
    };
    await sample('t0');
    await page.waitForTimeout(120);
    await sample('t120');
    await page.waitForTimeout(200);
    await sample('t320');
    await page.waitForTimeout(1500);
    await sample('t1800');
    const last = samples[samples.length - 1];
    const blur = samples.flatMap((s) => s.filters);
    record('crisp', scope, blur.length === 0 ? 'PASS' : 'FAIL', blur.length ? `blur/filter on entrance: ${[...new Set(blur)].join(', ')}` : 'no blur/filter on entrance at any sample');
    record('crisp-visible', scope, last.minOpacity >= 0.99 && samples[2].minOpacity >= 0.99 ? 'PASS' : 'FAIL', `hero opacity t0=${round(samples[0].minOpacity, 2)} t120=${round(samples[1].minOpacity, 2)} t320=${round(samples[2].minOpacity, 2)} t1800=${round(samples[3].minOpacity, 2)}`);
    record('icon-font-ready', scope, 'INFO', `Material Symbols loaded by t1800: ${last.iconsReady}`);
    const logo = await page.evaluate(() => {
      const img = document.querySelector('header a[aria-label="CodeViz Home"] img');
      const preload = document.querySelector('link[rel="preload"][as="image"]')?.getAttribute('href');
      return { src: img?.getAttribute('src'), complete: img?.complete, naturalWidth: img?.naturalWidth, preload };
    });
    record('logo-preload', scope, logo.preload === logo.src && logo.naturalWidth > 0 ? 'PASS' : 'FAIL', `navbar renders ${logo.src}, index.html preloads ${logo.preload}`);
    record('pageerror', `${scope} first-load`, errors.length === 0 ? 'PASS' : 'FAIL', `${errors.length} pageerror(s)${errors.length ? `: ${errors.slice(0, 2).join(' | ')}` : ''}`);
  } catch (err) {
    record('exception', scope, 'FAIL', String(err && err.message ? err.message : err).split('\n')[0].slice(0, 300));
  } finally {
    await context.close();
  }
}

/* ---------- internal links resolve (desktop, light) ---------- */
async function runLinks(browser) {
  const scope = 'links';
  const context = await makeContext(browser, 'light', { width: 1440, height: 900 });
  const page = await context.newPage();
  page.setDefaultTimeout(20000);
  const bucket = { consoleErrors: [], pageErrors: [], failedRequests: [], dialogs: [] };
  attachHealth(page, bucket);
  try {
    await page.goto(`${BASE_URL}/`, { waitUntil: 'load' });
    await waitForLanding(page);
    const hrefs = await page.evaluate(() => [...new Set(Array.from(document.querySelectorAll('a[href]')).map((a) => a.getAttribute('href')))]);
    const internal = hrefs.filter((h) => h.startsWith('/') || h.startsWith('#'));
    const expected = {
      Visualizers: '/#interactive-labs',
      'DSA — Linear': '/courses/dsa',
      'DSA — Non-Linear': '/courses/dsa-nonlinear',
      'C Programming': '/courses/c-pointers',
      'SQL & PostgreSQL': '/courses/sql-postgresql',
    };
    const navFooter = await page.evaluate(() =>
      Object.fromEntries(
        Array.from(document.querySelectorAll('header a, footer a')).map((a) => [a.textContent.trim() || a.getAttribute('aria-label'), a.getAttribute('href')])
      )
    );
    const wrong = Object.entries(expected).filter(([label, href]) => navFooter[label] !== href);
    record('hrefs', scope, wrong.length === 0 ? 'PASS' : 'FAIL', wrong.length ? `unexpected destinations: ${wrong.map(([l, h]) => `${l} -> ${navFooter[l]} (expected ${h})`).join('; ')}` : `Visualizers -> ${navFooter.Visualizers}; DSA Linear/Non-Linear, C Programming, SQL & PostgreSQL all resolve to their own routes`);

    const bad = [];
    for (const href of internal) {
      const isHashOnly = href.startsWith('#');
      const resp = await page.goto(`${BASE_URL}${href}`, { waitUntil: 'load' });
      await page.waitForFunction(() => !document.querySelector('[aria-hidden="true"].motion-safe\\:animate-pulse') && document.body.innerText.trim().length > 20, null, { timeout: 15000 }).catch(() => {});
      // Wait for smooth scrolling to settle before judging hash anchors.
      await page
        .waitForFunction(
          () => new Promise((resolve) => {
            const y0 = window.scrollY;
            setTimeout(() => resolve(window.scrollY === y0), 180);
          }),
          null,
          { timeout: 4000 }
        )
        .catch(() => {});
      await page.waitForTimeout(120);
      const text = await page.evaluate(() => document.body.innerText);
      const status = resp?.status() ?? (isHashOnly ? 200 : 0);
      const notFound = /Page not found/.test(text);
      const hashTarget = href.split('#')[1];
      let hashOk = true;
      if (hashTarget) {
        hashOk = await page.evaluate((id) => {
          const sec = document.getElementById(id);
          const header = document.querySelector('header');
          if (!sec) return false;
          if (id === 'interactive-labs') {
            if (!header) return false;
            const top = sec.getBoundingClientRect().top;
            return top >= header.getBoundingClientRect().bottom - 2 && top < window.innerHeight;
          }
          return true;
        }, hashTarget);
      }
      if (status !== 200 || notFound || !hashOk) bad.push(`${href} -> HTTP ${status}${notFound ? ' 404 screen' : ''}${!hashOk ? ` (#${hashTarget} missing or not settled below the header)` : ''}`);
    }
    record('links', scope, bad.length === 0 ? 'PASS' : 'FAIL', bad.length ? bad.join('; ') : `${internal.length} unique internal hrefs: all HTTP 200, no 404 screen, #interactive-labs scrolls below the header`);
    const failed = bucket.failedRequests.filter((f) => f.url.startsWith(BASE_URL));
    if (failed.length) record('network', `${scope} sweep`, 'FAIL', `${failed.length} same-origin request(s) failed during link sweep: ${JSON.stringify(failed.slice(0, 3))}`);
    if (bucket.pageErrors.length) record('pageerror', `${scope} sweep`, 'FAIL', `${bucket.pageErrors.length} pageerror(s): ${JSON.stringify(bucket.pageErrors.slice(0, 3))}`);
  } catch (err) {
    record('exception', scope, 'FAIL', String(err && err.message ? err.message : err).split('\n')[0].slice(0, 300));
  } finally {
    await context.close();
  }
}

/* ---------- main ---------- */
async function main() {
  console.log(`Module 1 gate -> ${BASE_URL}  viewports=${VIEWPORTS.map((v) => v.name).join(',')}  themes=${THEMES.join(',')}`);
  const browser = await launchBrowser();
  try {
    if (!ONLY || ONLY === '1440x900') await runLinks(browser);
    for (const theme of THEMES) {
      for (const vp of VIEWPORTS) await runCombo(browser, theme, vp);
    }
    for (const theme of THEMES) {
      for (const name of ['1440x900', '390x844']) {
        if (ONLY && !name.includes(ONLY)) continue;
        await runFirstLoad(browser, theme, name);
      }
    }
  } finally {
    await browser.close();
  }

  const failed = results.filter((r) => r.status === 'FAIL');
  const warn = results.filter((r) => r.status === 'WARN');
  const info = results.filter((r) => r.status === 'INFO');
  console.log('\n===== SUMMARY =====');
  console.log(`checks: ${results.length}  PASS: ${results.length - failed.length - warn.length - info.length}  FAIL: ${failed.length}  WARN: ${warn.length}  INFO: ${info.length}`);
  const byId = new Map();
  for (const r of results) byId.set(r.id, (byId.get(r.id) || 0) + 1);
  for (const [id, count] of byId) {
    const f = failed.filter((r) => r.id === id).length;
    const w = warn.filter((r) => r.id === id).length;
    console.log(`  ${id.padEnd(16)} x${String(count).padStart(2)}  ${f ? `FAIL(${f})` : w ? `WARN(${w})` : 'ok'}`);
  }
  if (failed.length) {
    console.log('\nFailures:');
    for (const r of failed) console.log(`  - [${r.id}] ${r.scope}: ${r.detail}`);
    process.exitCode = 1;
  } else {
    console.log('\nModule 1 gate: GREEN (0 issues)');
  }
}

main().catch((err) => {
  console.error('verify-module1 crashed:', err);
  process.exit(1);
});
