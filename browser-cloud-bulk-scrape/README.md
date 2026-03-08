# Bulk Scrape

Scrape multiple URLs in parallel using `client.scrape()` and `Promise.allSettled()`. Handles partial failures so you get all successful results and can log or retry failures.

## What this example does

- Defines a list of URLs and scrapes each with `client.scrape({ url, format: 'readability' })`
- Runs all requests in parallel with `Promise.allSettled()` so one failure doesn’t block others
- Logs how many succeeded, how many failed, and a short preview of each successful response

Use this when you need to batch-fetch many pages (sitemaps, feed URLs, list pages) without opening a long-lived session.

## Prerequisites

- Node.js 18+
- For cloud: TestMu AI credentials (`LT_USERNAME`, `LT_ACCESS_KEY`) in `.env` — see [TestMu AI](http://testmu.ai)

## Installation

```bash
git clone https://github.com/testmuai/browser-cloud-cookbook.git
cd browser-cloud-cookbook/examples/browser-cloud-bulk-scrape
npm install
```

## Quick start

1. Copy environment variables and add credentials (for cloud):

   ```bash
   cp .env.example .env
   ```

2. Run the example:

   ```bash
   npm start
   ```

   You’ll see a count of successful vs failed scrapes and a short content preview for each success.

## Key APIs

- `client.scrape({ url, format })` — Same as [quick-actions](../browser-cloud-quick-actions); no session required.
- `Promise.allSettled(promises)` — Waits for all scrapes to finish; each result is `{ status: 'fulfilled', value }` or `{ status: 'rejected', reason }`.

## Customization

Edit the `SAMPLE_URLS` array in `index.ts` to scrape your own list. You can also switch `format` to `'markdown'` or `'html'` and add retry logic for rejected promises.
