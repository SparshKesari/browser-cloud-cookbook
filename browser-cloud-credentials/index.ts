import 'dotenv/config';
import { Browser } from '@testmuai/browser-cloud';

async function main() {
  const client = new Browser();

  await client.credentials
    .create({
      origin: 'https://demo.testfire.net',
      value: { username: 'admin', password: 'admin' },
    })
    .catch((err: { error?: { message?: string } }) => {
      if (err?.error?.message === 'Credential already exists') return;
      throw err;
    });

  let session;
  let browser;
  try {
    session = await client.sessions.create({
      adapter: 'playwright',
      credentials: {},
      lambdatestOptions: {
        'LT:Options': {
          username: process.env.LT_USERNAME,
          accessKey: process.env.LT_ACCESS_KEY,
        },
      },
    });

    const out = await client.playwright.connect(session);
    browser = out.browser;
    const { page } = out;
    await page.goto('https://demo.testfire.net/login.aspx');
    await page.waitForTimeout(3000); // allow extension to fill
    const url = page.url();
    console.log('Landed on:', url);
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
