import 'dotenv/config';
import { Browser } from '@testmuai/browser-cloud';

const PROFILE_ID = 'cookbook-demo-profile';

async function main() {
  const client = new Browser();
  let session;
  let browser;
  try {
    session = await client.sessions.create({
      adapter: 'puppeteer',
      profileId: PROFILE_ID,
      lambdatestOptions: {
        'LT:Options': {
          username: process.env.LT_USERNAME,
          accessKey: process.env.LT_ACCESS_KEY,
        },
      },
    });

    browser = await client.puppeteer.connect(session);
    const [page] = await browser.pages();
    await page.goto('https://example.com');
    console.log('Title:', await page.title());
    // profile auto-saves on browser close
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
  console.log('Profile saved. Run again to load the same profile.');
}

main().catch(console.error);
