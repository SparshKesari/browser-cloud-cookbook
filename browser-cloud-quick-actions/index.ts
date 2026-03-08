import 'dotenv/config';
import fs from 'fs';
import { Browser } from '@testmuai/browser-cloud';

async function main() {
  const client = new Browser();

  const markdown = await client.scrape({
    url: 'https://example.com',
    format: 'markdown',
  });
  console.log('Scrape (markdown):', markdown.content?.slice(0, 200));

  const screenshot = await client.screenshot({
    url: 'https://example.com',
    fullPage: false,
    format: 'png',
  });
  if (screenshot.data) fs.writeFileSync('screenshot.png', screenshot.data);

  const pdf = await client.pdf({
    url: 'https://example.com',
    format: 'A4',
  });
  if (pdf.data) fs.writeFileSync('page.pdf', pdf.data);

  console.log('Done. Check screenshot.png and page.pdf');
}

main().catch(console.error);
