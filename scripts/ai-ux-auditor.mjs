import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const BASE_URL = process.env.PREVIEW_URL || 'http://127.0.0.1:4173';
const ROUTES = ['/', '/courses', '/practice', '/dashboard', '/workspace', '/visualize/bubble-sort'];
const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
];

const args = new Set(process.argv.slice(2));
const DRY_RUN = args.has('--dry-run');
const FULL_MODE = args.has('--full');

const OUT_DIR = path.resolve(process.cwd(), 'audit_reports');
const SCREENSHOT_DIR = path.join(OUT_DIR, 'screenshots');
const REPORT_PATH = path.join(OUT_DIR, 'UX_AUDIT_REPORT.md');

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
      const dirs = fs.readdirSync(localMsPlaywright).filter((d) => d.startsWith('chromium-')).sort().reverse();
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

function slugForCapture(route, viewportName, theme) {
  const routeSlug = route === '/' ? 'home' : route.replace(/^\//, '').replace(/[^a-z0-9]+/gi, '-');
  return `${routeSlug}__${viewportName}__${theme}.png`;
}

async function auditWithGemini(capture) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || DRY_RUN) {
    return { skipped: true, issues: [] };
  }

  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const imageBase64 = fs.readFileSync(capture.screenshotPath).toString('base64');

  const prompt = [
    'You are a strict Principal UI/UX Designer auditing CodeViz (an interactive visual programming platform).',
    `Inspect this full-page screenshot for route "${capture.route}" at ${capture.viewport.width}x${capture.viewport.height} (${capture.viewport.name}, ${capture.theme} mode).`,
    `Measured DOM metrics: overflow=${capture.metrics.hasOverflow} (scrollWidth=${capture.metrics.scrollWidth}, innerWidth=${capture.metrics.innerWidth}), consoleErrors=${capture.metrics.consoleErrors.length}, pageErrors=${capture.metrics.pageErrors.length}, tinyTapTargets=${capture.metrics.tinyTapTargets.length}, oversizedDesktopButtons=${capture.metrics.oversizedButtons.length}.`,
    'Flag ONLY concrete visual/UX issues you directly observe in the screenshot or DOM metrics:',
    '- Stretched/oversized buttons',
    '- Awkward empty whitespace or unbalanced header spacing',
    '- Inconsistent top-nav vs sidebar navigation shells',
    '- Prototype/staff leaks (e.g., "Admin (staff only)", "Inactive", raw debug labels)',
    '- Text clipping, truncation, or overlapping elements',
    '- Contrast failures in Light or Dark mode',
    '- Mobile crowding or horizontal overflow',
    'Return valid JSON matching this schema:',
    '{"issues":[{"severity":"Critical|High|Medium|Low","category":"string","summary":"string","fix":"string"}]}',
    'If no concrete visual/UX defects are present, return {"issues":[]}.',
  ].join('\n');

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType: 'image/png',
                data: imageBase64,
              },
            },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: 'application/json',
      },
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Gemini API error (${response.status}): ${errText.slice(0, 300)}`);
  }

  const data = await response.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{"issues":[]}';
  const parsed = JSON.parse(rawText);
  const issues = Array.isArray(parsed.issues) ? parsed.issues : [];

  return {
    skipped: false,
    issues: issues.map((issue) => ({
      severity: ['Critical', 'High', 'Medium', 'Low'].includes(issue.severity) ? issue.severity : 'Medium',
      route: capture.route,
      viewport: `${capture.viewport.name} (${capture.viewport.width}x${capture.viewport.height})`,
      theme: capture.theme,
      category: String(issue.category || 'Visual UX'),
      summary: String(issue.summary || ''),
      fix: String(issue.fix || ''),
    })),
  };
}

function buildDomDerivedIssues(captures) {
  const issues = [];
  for (const cap of captures) {
    const vpLabel = `${cap.viewport.name} (${cap.viewport.width}x${cap.viewport.height})`;
    if (cap.metrics.hasOverflow) {
      issues.push({
        severity: 'High',
        route: cap.route,
        viewport: vpLabel,
        theme: cap.theme,
        category: 'Horizontal Overflow',
        summary: `Page overflows horizontally (scrollWidth=${cap.metrics.scrollWidth} > innerWidth=${cap.metrics.innerWidth}).`,
        fix: 'Add min-w-0, flex-wrap, or overflow-x-hidden on the overflowing container.',
      });
    }
    if (cap.metrics.consoleErrors.length > 0 || cap.metrics.pageErrors.length > 0) {
      issues.push({
        severity: 'Critical',
        route: cap.route,
        viewport: vpLabel,
        theme: cap.theme,
        category: 'Runtime Errors',
        summary: `Detected ${cap.metrics.consoleErrors.length} console errors and ${cap.metrics.pageErrors.length} uncaught page errors.`,
        fix: 'Inspect and resolve runtime console/page errors on this route.',
      });
    }
    if (cap.metrics.oversizedButtons.length > 0) {
      issues.push({
        severity: 'Medium',
        route: cap.route,
        viewport: vpLabel,
        theme: cap.theme,
        category: 'Stretched Button',
        summary: `Found ${cap.metrics.oversizedButtons.length} desktop button(s) wider than 650px (${cap.metrics.oversizedButtons.map((b) => `"${b.text}" (${b.width}px)`).join(', ')}).`,
        fix: 'Constrain button width with w-auto or a compact CTA banner container.',
      });
    }
    if (cap.metrics.tinyTapTargets.length > 0) {
      issues.push({
        severity: 'Low',
        route: cap.route,
        viewport: vpLabel,
        theme: cap.theme,
        category: 'Tap Target Size',
        summary: `Found ${cap.metrics.tinyTapTargets.length} interactive element(s) smaller than 36px on ${cap.viewport.name}.`,
        fix: 'Increase padding or min-h-[36px] min-w-[36px] for comfortable touch/click targets.',
      });
    }
  }
  return issues;
}

function generateMarkdownReport({ captures, issues, aiEnabled }) {
  const severityOrder = ['Critical', 'High', 'Medium', 'Low'];
  const counts = {
    Critical: issues.filter((i) => i.severity === 'Critical').length,
    High: issues.filter((i) => i.severity === 'High').length,
    Medium: issues.filter((i) => i.severity === 'Medium').length,
    Low: issues.filter((i) => i.severity === 'Low').length,
  };

  const totalOverflows = captures.filter((c) => c.metrics.hasOverflow).length;
  const totalConsoleErrors = captures.reduce((sum, c) => sum + c.metrics.consoleErrors.length, 0);
  const totalPageErrors = captures.reduce((sum, c) => sum + c.metrics.pageErrors.length, 0);
  const totalOversized = captures.reduce((sum, c) => sum + c.metrics.oversizedButtons.length, 0);
  const totalTinyTargets = captures.reduce((sum, c) => sum + c.metrics.tinyTapTargets.length, 0);

  const lines = [
    '# CodeViz AI Visual UX Audit Report',
    '',
    `- **Generated:** ${new Date().toISOString()}`,
    `- **Target URL:** ${BASE_URL}`,
    `- **Mode:** ${DRY_RUN ? 'Dry Run (Playwright + DOM Metrics only)' : aiEnabled ? `Full AI Vision (${process.env.GEMINI_MODEL || 'gemini-2.5-flash'})` : 'DOM Metrics only (GEMINI_API_KEY not set)'}`,
    `- **Coverage:** ${captures.length} captures (${FULL_MODE ? 'Full Light + Dark matrix' : 'Light on all routes + Dark on / and /courses'})`,
    '',
    '## 1. Scorecard & DOM Health Summary',
    '',
    '| Metric | Value |',
    '| --- | --- |',
    `| Captures Analyzed | ${captures.length} |`,
    `| Horizontal Overflows | ${totalOverflows} |`,
    `| Console / Page Errors | ${totalConsoleErrors} / ${totalPageErrors} |`,
    `| Oversized Desktop Buttons (>650px) | ${totalOversized} |`,
    `| Tiny Tap Targets (<36px) | ${totalTinyTargets} |`,
    `| Issues (Critical / High / Medium / Low) | ${counts.Critical} / ${counts.High} / ${counts.Medium} / ${counts.Low} |`,
    '',
    '| Route | Viewport | Theme | Overflow | Console/Page Errors | Oversized Btns | Tiny Targets (<36px) | Screenshot |',
    '| --- | --- | --- | --- | --- | --- | --- | --- |',
  ];

  for (const cap of captures) {
    const relShot = path.relative(OUT_DIR, cap.screenshotPath).replace(/\\/g, '/');
    lines.push(
      `| \`${cap.route}\` | ${cap.viewport.name} (${cap.viewport.width}x${cap.viewport.height}) | ${cap.theme} | ${cap.metrics.hasOverflow ? `YES (${cap.metrics.scrollWidth}px)` : 'No'} | ${cap.metrics.consoleErrors.length}/${cap.metrics.pageErrors.length} | ${cap.metrics.oversizedButtons.length} | ${cap.metrics.tinyTapTargets.length} | [${path.basename(cap.screenshotPath)}](${relShot}) |`,
    );
  }

  lines.push('', '## 2. Prioritized Issues by Severity', '');
  if (issues.length === 0) {
    lines.push('No Critical, High, Medium, or Low issues were flagged in this run.');
  } else {
    for (const sev of severityOrder) {
      const group = issues.filter((i) => i.severity === sev);
      if (group.length === 0) continue;
      lines.push(`### ${sev} (${group.length})`, '');
      for (const item of group) {
        lines.push(`- **[${item.category}] \`${item.route}\` (${item.viewport}, ${item.theme})**: ${item.summary}`);
        lines.push(`  - *Fix:* ${item.fix}`);
      }
      lines.push('');
    }
  }

  const urgent = issues.filter((i) => i.severity === 'Critical' || i.severity === 'High');
  lines.push('## 3. Antigravity Fix Prompt', '');
  if (urgent.length === 0) {
    lines.push('```text', 'No Critical or High severity visual/DOM issues found. Maintain current visual QA standards.', '```');
  } else {
    lines.push('```text');
    lines.push('Act as a Principal Frontend & UX Engineer on CodeViz. Fix these Critical and High visual/UX issues identified by the AI Visual UX Auditor:');
    urgent.forEach((item, idx) => {
      lines.push(`${idx + 1}. [${item.severity}] ${item.route} (${item.viewport}, ${item.theme}) - ${item.summary} Fix: ${item.fix}`);
    });
    lines.push('Verify with npm run build, npm test, npm run e2e:smoke, and npm run audit:ai:dry.');
    lines.push('```');
  }
  lines.push('');

  return lines.join('\n');
}

async function run() {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  const browser = await launchBrowser();
  const captures = [];

  try {
    const plan = [];
    for (const route of ROUTES) {
      const themes = FULL_MODE || route === '/' || route === '/courses' ? ['light', 'dark'] : ['light'];
      for (const theme of themes) {
        for (const viewport of VIEWPORTS) {
          plan.push({ route, theme, viewport });
        }
      }
    }

    const contexts = {};
    for (const theme of ['light', 'dark']) {
      const context = await browser.newContext({
        colorScheme: theme,
        viewport: { width: 1440, height: 900 },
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
      contexts[theme] = { context, page };
    }

    for (const item of plan) {
      const { page } = contexts[item.theme];
      const consoleErrors = [];
      const pageErrors = [];

      const onConsole = (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      };
      const onPageError = (err) => {
        pageErrors.push(err.message);
      };

      page.on('console', onConsole);
      page.on('pageerror', onPageError);

      await page.setViewportSize({ width: item.viewport.width, height: item.viewport.height });
      await page.goto(`${BASE_URL}${item.route}`, { waitUntil: 'domcontentloaded' });
      await page.waitForFunction(() => document.body.innerText.trim().length > 20);
      await page.waitForTimeout(250);

      const domMetrics = await page.evaluate((vpName) => {
        const scrollWidth = document.documentElement.scrollWidth;
        const innerWidth = window.innerWidth;
        const hasOverflow = scrollWidth > innerWidth;

        const interactive = Array.from(document.querySelectorAll('a, button, input, select, textarea, [role="button"]'));
        const tinyTapTargets = [];
        const oversizedButtons = [];

        for (const el of interactive) {
          // Skip visually-hidden skip links (full-size on focus) and native checkboxes/radios whose label provides the tap area.
          if (el.classList.contains('sr-only') || el.matches('input[type="checkbox"], input[type="radio"]')) {
            continue;
          }
          const rect = el.getBoundingClientRect();
          const style = window.getComputedStyle(el);
          if (style.display === 'none' || style.visibility === 'hidden' || rect.width === 0 || rect.height === 0) {
            continue;
          }
          const label = (el.getAttribute('aria-label') || el.textContent || el.tagName).trim().replace(/\s+/g, ' ').slice(0, 40);
          if (rect.width < 36 || rect.height < 36) {
            tinyTapTargets.push({ label, width: Math.round(rect.width), height: Math.round(rect.height) });
          }
          const isButtonLike =
            el.tagName === 'BUTTON' ||
            el.getAttribute('role') === 'button' ||
            (el.tagName === 'A' && /(btn|button|cta|inline-flex)/i.test(el.className || ''));
          if (vpName === 'desktop' && isButtonLike && rect.width > 650) {
            oversizedButtons.push({ text: label, width: Math.round(rect.width) });
          }
        }

        return {
          scrollWidth,
          innerWidth,
          hasOverflow,
          tinyTapTargets,
          oversizedButtons,
        };
      }, item.viewport.name);

      const filename = slugForCapture(item.route, item.viewport.name, item.theme);
      const screenshotPath = path.join(SCREENSHOT_DIR, filename);
      await page.screenshot({ path: screenshotPath, fullPage: true });

      page.off('console', onConsole);
      page.off('pageerror', onPageError);

      captures.push({
        route: item.route,
        theme: item.theme,
        viewport: item.viewport,
        screenshotPath,
        metrics: {
          ...domMetrics,
          consoleErrors,
          pageErrors,
        },
      });
    }

    for (const entry of Object.values(contexts)) {
      await entry.context.close();
    }
  } finally {
    await browser.close();
  }

  const domIssues = buildDomDerivedIssues(captures);
  const aiIssues = [];
  const aiEnabled = Boolean(process.env.GEMINI_API_KEY) && !DRY_RUN;

  if (aiEnabled) {
    for (const cap of captures) {
      const res = await auditWithGemini(cap);
      aiIssues.push(...res.issues);
    }
  }

  const allIssues = [...domIssues, ...aiIssues];
  const report = generateMarkdownReport({ captures, issues: allIssues, aiEnabled });
  fs.writeFileSync(REPORT_PATH, report, 'utf8');

  console.log(
    JSON.stringify(
      {
        reportPath: REPORT_PATH,
        captures: captures.length,
        aiEnabled,
        dryRun: DRY_RUN,
        issueCount: allIssues.length,
        overflows: captures.filter((c) => c.metrics.hasOverflow).length,
      },
      null,
      2,
    ),
  );
}

run().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
