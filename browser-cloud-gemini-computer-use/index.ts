import 'dotenv/config';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { Browser } from '@testmuai/browser-cloud';

const task = process.env.TASK ?? 'Describe what you see on this page.';

async function main() {
  const genai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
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

    const computer = (client.sessions as { computer: (id: string, p: unknown, opts: { action: string }) => Promise<{ base64_image?: string }> }).computer;
    const { base64_image } = await computer(session.id, page, { action: 'screenshot' });
    if (!base64_image) {
      console.log('No screenshot.');
      return;
    }

    const model = genai.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const result = await model.generateContent([
      task,
      {
        inlineData: {
          mimeType: 'image/png',
          data: base64_image,
        },
      },
    ]);
    const text = result.response.text();
    console.log('Gemini:', text);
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
