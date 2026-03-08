import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { Browser } from '@testmuai/browser-cloud';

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
        },
      },
    });

    // Upload a small file into the session
    const sample = Buffer.from('Hello from Browser Cloud file transfer', 'utf-8');
    await client.files.uploadToSession(session.id, sample, 'hello.txt');
    console.log('Uploaded hello.txt to session');

    const out = await client.playwright.connect(session);
    browser = out.browser;
    const { page } = out;
    await page.goto('https://example.com');
    // In a real flow you might download a file from the page; here we just demo the API exists
    console.log('Session ready. Use client.files.downloadFromSession(session.id, url) to download from a page URL.');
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
