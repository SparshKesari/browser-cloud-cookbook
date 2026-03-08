import 'dotenv/config';
import { Browser } from '@testmuai/browser-cloud';

/**
 * Magnitude AI pattern: pass the page from Browser Cloud to startBrowserAgent().
 * When magnitude-core is installed:
 *   import { startBrowserAgent } from 'magnitude-core';
 *   const agent = await startBrowserAgent({ page, model: { ... } });
 *   const result = await agent.run(TASK, { data: z.object({ ... }) });
 */
const TASK = process.env.TASK ?? 'Go to example.com and tell me the main heading.';

async function main() {
  const client = new Browser();
  let session;
  let browser;
  try {
    session = await client.sessions.create({
      adapter: 'playwright',
      lambdatestOptions: {
        'LT:Options': {
          username: process.env.LT_USERNAME,
          accessKey: process.env.LT_ACCESS_KEY,
          video: true,
        },
      },
    });
    const out = await client.playwright.connect(session);
    browser = out.browser;
    const { page } = out;
    await page.goto('https://example.com');

    // Without magnitude-core we just demonstrate the page is ready for an agent
    const heading = await page.$eval('h1', (el) => el.textContent).catch(() => null);
    console.log('Page title:', await page.title());
    console.log('Heading:', heading ?? '(none)');
    console.log('Pass this page to startBrowserAgent({ page, ... }) for full Magnitude flow.');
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
