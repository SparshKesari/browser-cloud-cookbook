import 'dotenv/config';
import { Browser } from '@testmuai/browser-cloud';

async function main() {
  const client = new Browser();
  let session;
  let browser;
  try {
    session = await client.sessions.create({
      adapter: 'puppeteer',
      stealthConfig: {
        humanizeInteractions: true,
        randomizeUserAgent: true,
        randomizeViewport: true,
      },
      lambdatestOptions: {
        'LT:Options': {
          username: process.env.LT_USERNAME,
          accessKey: process.env.LT_ACCESS_KEY,
        },
      },
    });

    browser = await client.puppeteer.connect(session);
    const page = (await browser.pages())[0];
    await page.goto('https://bot.sannysoft.com');
    await page.screenshot({ path: 'stealth-result.png' });
    console.log('Screenshot saved to stealth-result.png');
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
