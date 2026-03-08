import 'dotenv/config';
import { Browser } from '@testmuai/browser-cloud';

async function main() {
  const client = new Browser();
  let session;
  let driver;
  try {
    session = await client.sessions.create({
      adapter: 'selenium',
      lambdatestOptions: {
        build: 'Browser Cloud Cookbook',
        name: 'Selenium',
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

    driver = await client.selenium.connect(session);
    await driver.get('https://news.ycombinator.com');
    console.log(await driver.getTitle());
  } finally {
    if (driver) {
      try {
        await driver.quit();
      } catch (_) {}
    }
    if (session) {
      await client.sessions.release(session.id);
      console.log('Session released.');
    }
  }
}

main().catch(console.error);
