import 'dotenv/config';
import { Browser } from '@testmuai/browser-cloud';

const MATRIX = [
  { browserName: 'Chrome', platformName: 'Windows 11' },
  { browserName: 'Firefox', platformName: 'Windows 11' },
  { browserName: 'Safari', platformName: 'macOS Sonoma' },
  { browserName: 'MicrosoftEdge', platformName: 'Windows 11' },
  { browserName: 'Chrome', platformName: 'Android 14', deviceName: 'Samsung Galaxy S24' },
];

async function main() {
  const client = new Browser();

  const results = await Promise.all(
    MATRIX.map(async (caps, i) => {
      let session;
      let browser;
      try {
        session = await client.sessions.create({
          adapter: 'playwright',
          lambdatestOptions: {
            build: 'Browser Cloud Cookbook',
            name: `Parallel - ${caps.browserName}`,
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
        const passed = title.length > 0;
        return {
          browser: caps.browserName,
          platform: caps.platformName,
          passed,
          title,
          sessionUrl: session.sessionViewerUrl,
        };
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

  console.log(`${results.filter((r) => r.passed).length}/${MATRIX.length} passed`);
  console.table(results);
}

main().catch(console.error);
