import 'dotenv/config';
import { Browser } from '@testmuai/browser-cloud';

async function main() {
  const client = new Browser();
  let session;
  let browser;
  try {
    session = await client.sessions.create({
      adapter: 'playwright',
      lambdatestOptions: {
        build: 'Smoke Tests - Sprint 42',
        name: 'Homepage Load Test',
        platformName: 'macOS Sonoma',
        browserName: 'Safari',
        browserVersion: 'latest',
        'LT:Options': {
          username: process.env.LT_USERNAME,
          accessKey: process.env.LT_ACCESS_KEY,
          video: true,
          console: true,
          network: true,
          timezone: 'Asia/Kolkata',
          geoLocation: 'IN',
          resolution: '1920x1080',
        },
      },
    });

    console.log('Watch live:', session.sessionViewerUrl);
    console.log('Dashboard:', session.debugUrl);

    const out = await client.playwright.connect(session);
    browser = out.browser;
    const { page } = out;
    await page.goto('https://example.com');
    console.log(await page.title());
  } finally {
    if (browser) {
      try {
        await browser.close();
      } catch (_) {}
    }
    if (session) {
      await client.sessions.release(session.id);
      console.log('Session released.');
    }
  }
}

main().catch(console.error);
