import 'dotenv/config';
import { Browser } from '@testmuai/browser-cloud';

async function main() {
  const client = new Browser();
  const tunnelName = 'cookbook-tunnel-' + Date.now();
  let session;
  let browser;
  try {
    session = await client.sessions.create({
      adapter: 'playwright',
      tunnel: true,
      tunnelName,
      lambdatestOptions: {
        'LT:Options': {
          username: process.env.LT_USERNAME,
          accessKey: process.env.LT_ACCESS_KEY,
          tunnel: true,
          tunnelName,
        },
      },
    });

    const out = await client.playwright.connect(session);
    browser = out.browser;
    const { page } = out;
    // Point to your local server when running one, e.g. http://localhost:3000
    await page.goto('https://example.com');
    console.log('Title:', await page.title());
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
