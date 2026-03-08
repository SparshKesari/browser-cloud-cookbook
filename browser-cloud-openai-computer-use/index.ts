import 'dotenv/config';
import OpenAI from 'openai';
import { Browser } from '@testmuai/browser-cloud';

const task = process.env.TASK ?? 'Go to example.com and tell me the page title.';

async function main() {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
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

    const computer = (client.sessions as { computer: (id: string, p: unknown, opts: { action: string; coordinate?: number[]; text?: string }) => Promise<{ base64_image?: string }> }).computer;
    const { base64_image } = await computer(session.id, page, { action: 'screenshot' });
    if (!base64_image) {
      console.log('No screenshot.');
      return;
    }

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'user', content: task },
        {
          role: 'user',
          content: [
            { type: 'text', text: 'Current screenshot:' },
            { type: 'image_url', image_url: { url: `data:image/png;base64,${base64_image}` } },
          ],
        },
      ],
      max_tokens: 1024,
    });
    const text = response.choices[0]?.message?.content ?? '';
    console.log('Assistant:', text);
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
