import 'dotenv/config';
import { Browser } from '@testmuai/browser-cloud';

async function main() {
  const client = new Browser();
  const cloudUrl = process.env.EXTENSION_CLOUD_URL;

  let session;
  let browser;
  try {
    const createOptions: Parameters<typeof client.sessions.create>[0] = {
      adapter: 'playwright',
      lambdatestOptions: {
        'LT:Options': {
          username: process.env.LT_USERNAME,
          accessKey: process.env.LT_ACCESS_KEY,
        },
      },
    };

    if (cloudUrl) {
      const ext = await client.extensions.register({
        name: 'Demo Extension',
        version: '1.0.0',
        cloudUrl,
      });
      createOptions.extensionIds = [ext.id];
    }

    session = await client.sessions.create(createOptions);
    const out = await client.playwright.connect(session);
    browser = out.browser;
    const { page } = out;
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
