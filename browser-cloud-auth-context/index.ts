import 'dotenv/config';
import fs from 'fs';
import { Browser } from '@testmuai/browser-cloud';

const AUTH_FILE = 'auth-context.json';

async function main() {
  const client = new Browser();

  // Session 1: log in (or use a pre-saved context file) and save context
  let session1;
  let browser1;
  try {
    session1 = await client.sessions.create({
      adapter: 'playwright',
      lambdatestOptions: {
        build: 'Browser Cloud Cookbook',
        name: 'Auth Context S1',
        platformName: 'Windows 11',
        browserName: 'Chrome',
        browserVersion: 'latest',
        'LT:Options': {
          username: process.env.LT_USERNAME,
          accessKey: process.env.LT_ACCESS_KEY,
          video: true,
          console: true,
        },
      },
    });
    const out1 = await client.playwright.connect(session1);
    browser1 = out1.browser;
    const { page: p1 } = out1;
    await p1.goto('https://example.com');
    const savedCtx = await client.context.getContext(p1);
    fs.writeFileSync(AUTH_FILE, JSON.stringify(savedCtx));
  } finally {
    if (browser1) {
      try {
        await browser1.close();
      } catch (_) {}
    }
    if (session1) {
      await client.sessions.release(session1.id);
      console.log('Session 1 released.');
    }
  }

  // Session 2: load context and reuse (no re-login)
  let session2;
  let browser2;
  try {
    session2 = await client.sessions.create({
      adapter: 'playwright',
      sessionContext: JSON.parse(fs.readFileSync(AUTH_FILE, 'utf-8')),
      lambdatestOptions: {
        build: 'Browser Cloud Cookbook',
        name: 'Auth Context S2',
        platformName: 'Windows 11',
        browserName: 'Chrome',
        browserVersion: 'latest',
        'LT:Options': {
          username: process.env.LT_USERNAME,
          accessKey: process.env.LT_ACCESS_KEY,
          video: true,
          console: true,
        },
      },
    });
    const out2 = await client.playwright.connect(session2);
    browser2 = out2.browser;
    const { page: p2 } = out2;
    await p2.goto('https://example.com');
    console.log('Session 2 loaded with saved context. Title:', await p2.title());
  } finally {
    if (browser2) {
      try {
        await browser2.close();
      } catch (_) {}
    }
    if (session2) {
      await client.sessions.release(session2.id);
      console.log('Session 2 released.');
    }
  }

  try {
    fs.unlinkSync(AUTH_FILE);
  } catch {
    // ignore
  }
}

main().catch(console.error);
