import 'dotenv/config';
import { Browser } from '@testmuai/browser-cloud';

async function main() {
  const client = new Browser();
  let session;
  let browser;
  try {
    session = await client.sessions.create({
      adapter: 'puppeteer',
      lambdatestOptions: {
        build: 'Browser Cloud Cookbook',
        name: 'Puppeteer',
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

    console.log('Live view:', session.sessionViewerUrl);
    browser = await client.puppeteer.connect(session);
    const page = (await browser.pages())[0];
    await page.goto('https://news.ycombinator.com');

    const stories = await page.$$eval('.athing', (els) =>
      els.slice(0, 5).map((el) => el.querySelector('.titleline a')?.textContent)
    );
    console.log(stories);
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
