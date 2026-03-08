import 'dotenv/config';
import { Browser } from '@testmuai/browser-cloud';

const SAMPLE_URLS = [
  'https://news.ycombinator.com',
  'https://example.com',
  'https://httpbin.org/html',
];

async function main() {
  const client = new Browser();

  const results = await Promise.allSettled(
    SAMPLE_URLS.map((url) => client.scrape({ url, format: 'readability' }))
  );

  const successful = results
    .filter((r): r is PromiseFulfilledResult<Awaited<ReturnType<typeof client.scrape>>> => r.status === 'fulfilled')
    .map((r) => r.value);
  const failed = results.filter((r) => r.status === 'rejected').length;

  console.log(`Scraped ${successful.length}/${SAMPLE_URLS.length} pages. Failed: ${failed}`);
  successful.forEach((s, i) => {
    console.log(`  ${i + 1}: ${(s.content ?? '').slice(0, 80)}...`);
  });
}

main().catch(console.error);
