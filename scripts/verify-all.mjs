import { spawn, spawnSync } from 'node:child_process';

const PREVIEW_URL = 'http://127.0.0.1:4173';
const isWindows = process.platform === 'win32';

function runStep(label, command, args) {
  console.log(`\n==> ${label}`);
  const result = spawnSync(command, args, {
    stdio: 'inherit',
    shell: isWindows,
  });
  if (result.error) {
    throw result.error;
  }
  if (result.status !== 0) {
    throw new Error(`${label} failed with exit code ${result.status}`);
  }
}

async function waitForServer(url, timeoutMs = 30000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // Server still starting
    }
    await new Promise((resolve) => setTimeout(resolve, 400));
  }
  throw new Error(`Timed out waiting for preview server at ${url}`);
}

function stopProcessTree(child) {
  if (!child || child.pid == null || child.killed) return;
  try {
    if (isWindows) {
      spawnSync('taskkill', ['/PID', String(child.pid), '/T', '/F'], { stdio: 'ignore' });
    } else {
      child.kill('SIGTERM');
    }
  } catch {
    // Ignore cleanup errors
  }
}

async function main() {
  runStep('1/4 Strict TypeScript Check', 'npx', ['tsc', '--noEmit', '--noUnusedLocals', '--noUnusedParameters']);
  runStep('2/4 Production Build', 'npm', ['run', 'build']);
  runStep('3/4 Unit & Integration Tests', 'npm', ['test']);

  console.log('\n==> 4/4 Vite Preview + Playwright E2E Smoke');
  const preview = spawn('npx', ['vite', 'preview', '--host', '127.0.0.1', '--port', '4173', '--strictPort'], {
    stdio: 'inherit',
    shell: isWindows,
  });

  try {
    await waitForServer(PREVIEW_URL);
    runStep('Playwright E2E Smoke', 'npm', ['run', 'e2e:smoke']);
  } finally {
    stopProcessTree(preview);
  }

  console.log('\nAll verify:all gates passed.');
}

main().catch((err) => {
  console.error(`\nverify:all failed: ${err.message}`);
  process.exitCode = 1;
});
