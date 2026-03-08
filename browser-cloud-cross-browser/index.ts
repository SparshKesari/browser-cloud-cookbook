import 'dotenv/config';
import { Browser } from '@testmuai/browser-cloud';

const MATRIX = [
  { browserName: 'Chrome', platformName: 'Windows 11' },
  { browserName: 'Firefox', platformName: 'Windows 11' },
  { browserName: 'Safari', platformName: 'macOS Sonoma' },
];

async function main() {
  const client = new Browser();

  const results = await Promise.all(
    MATRIX.map(async (caps) => {
      let session;
      let browser;
      try {
        session = await client.sessions.create({
          adapter: 'playwright',
          lambdatestOptions: {
            build: 'Browser Cloud Cookbook',
            name: `Cross-Browser - ${caps.browserName}`,
            ...caps,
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
        await page.goto('https://example.com');
        const title = await page.title();
        return { browser: caps.browserName, title };
      } finally {
        if (browser) {
          try {
            await browser.close();
          } catch (_) {}
        }
        if (session) {
          await client.sessions.release(session.id);
        }
      }
    })
  );

  console.table(results);
}

main().catch(console.error);
