# Quick Actions

One-line scrape, screenshot, and PDF without managing a session. The SDK creates a short-lived browser, navigates, captures, and tears down automatically — ideal for fast one-off fetches or when you don't need to keep a session open.

## What this example does

- **Scrape** a URL to markdown (or html, text, readability) with `client.scrape({ url, format })`
- **Screenshot** a page to PNG with `client.screenshot({ url, fullPage, format })`
- **Generate a PDF** with `client.pdf({ url, format })`

No `sessions.create()` or `connect()` — the SDK handles the browser lifecycle for you. For cloud runs, ensure `LT_USERNAME` and `LT_ACCESS_KEY` are set in `.env` if the SDK uses them for quick actions.

## Prerequisites

- Node.js 18+
- For cloud: TestMu AI credentials (`LT_USERNAME`, `LT_ACCESS_KEY`) in `.env` — see [TestMu AI](http://testmu.ai)

## Installation

```bash
git clone https://github.com/testmuai/browser-cloud-cookbook.git
cd browser-cloud-cookbook/examples/browser-cloud-quick-actions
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

   The script scrapes example.com to markdown, saves a screenshot to `screenshot.png`, and a PDF to `page.pdf`.

## Key APIs

| API | Description |
|-----|-------------|
| `client.scrape({ url, format })` | Returns `{ title, content, url }`. `format`: `'html'` \| `'markdown'` \| `'text'` \| `'readability'` |
| `client.screenshot({ url, fullPage?, format? })` | Returns image buffer or `{ data, format, width, height }`. `format`: `'png'` \| `'jpeg'` \| `'webp'` |
| `client.pdf({ url, format? })` | Returns PDF buffer or `{ data }`. `format`: e.g. `'A4'` |

## When to use quick actions vs sessions

- **Quick actions** — Single URL, no interaction (scrape, screenshot, PDF). Fastest option.
- **Sessions** — Multi-step flows, login, clicks, or when you need to reuse the same browser (see [browser-cloud-playwright](../browser-cloud-playwright) or [browser-cloud-puppeteer](../browser-cloud-puppeteer)).
