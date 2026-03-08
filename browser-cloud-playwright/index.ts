import 'dotenv/config';
import { Browser } from '@testmuai/browser-cloud';

async function main() {
  const client = new Browser();
  let session: Awaited<ReturnType<Browser['sessions']['create']>> | undefined;
  let browser: Awaited<ReturnType<Browser['playwright']['connect']>>['browser'] | undefined;
  try {
    session = await client.sessions.create({
      adapter: 'playwright',
      lambdatestOptions: {
        build: 'Browser Cloud Cookbook',
        name: 'Playwright',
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

    const out = await client.playwright.connect(session);
    browser = out.browser;
    const { page } = out;
    await page.goto('https://news.ycombinator.com');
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
