import { After, AfterAll, Before, BeforeAll, setDefaultTimeout } from '@cucumber/cucumber';
import { spawn, type ChildProcess } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { chromium } from 'playwright';
import type { DemoWorld } from './world';

setDefaultTimeout(15_000);

let appProcess: ChildProcess | undefined;

async function getAvailablePort(): Promise<number> {
  const probe = createServer();
  probe.listen(0, '127.0.0.1');
  await once(probe, 'listening');
  const address = probe.address();
  if (!address || typeof address === 'string') throw new Error('Could not select a local port.');
  await new Promise<void>((resolve, reject) => probe.close((error) => error ? reject(error) : resolve()));
  return address.port;
}

BeforeAll(async function () {
  const port = await getAvailablePort();
  const appUrl = `http://127.0.0.1:${port}`;
  process.env.BASE_URL = appUrl;
  appProcess = spawn(process.execPath, ['app/server.mjs'], {
    stdio: 'ignore',
    env: { ...process.env, PORT: String(port) },
  });

  const deadline = Date.now() + 10_000;
  while (Date.now() < deadline) {
    if (appProcess.exitCode !== null) {
      throw new Error(`Demo app exited before startup (code ${appProcess.exitCode}).`);
    }
    try {
      const response = await fetch(`${appUrl}/en/login`);
      const html = await response.text();
      if (response.ok && html.includes('Sign in')) return;
    } catch {
      // Wait for the local app to become ready.
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  appProcess.kill();
  throw new Error(`Demo app did not become ready at ${appUrl}.`);
});

AfterAll(async function () {
  if (appProcess && appProcess.exitCode === null) {
    const exited = once(appProcess, 'exit');
    appProcess.kill();
    await exited;
  }
});

Before(async function (this: DemoWorld) {
  this.browser = await chromium.launch({ headless: true });
  this.page = await this.browser.newPage();
});

After(async function (this: DemoWorld) {
  await this.page?.close();
  await this.browser?.close();
});
