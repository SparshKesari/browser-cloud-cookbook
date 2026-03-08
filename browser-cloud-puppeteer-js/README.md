# Browser Cloud + Puppeteer (JavaScript)

Same flow as [browser-cloud-puppeteer](../browser-cloud-puppeteer) but in plain JavaScript (CommonJS/ESM). No TypeScript or build step — run with `node index.js` or `npm start`.

## What this example does

- Creates a Browser Cloud session with `adapter: 'puppeteer'`
- Connects via `client.puppeteer.connect(session)` to get a Puppeteer `Browser` instance
- Navigates to a URL (e.g. Hacker News) and extracts data (e.g. top story titles)
- Closes the browser and releases the session in a `finally` block

## Prerequisites

- Node.js 18+
- TestMu AI credentials: `LT_USERNAME`, `LT_ACCESS_KEY` in `.env` — [TestMu AI Browser Cloud](http://testmu.ai/browser-cloud)

## Installation

```bash
git clone https://github.com/testmuai/browser-cloud-cookbook.git
cd browser-cloud-cookbook/examples/browser-cloud-puppeteer-js
npm install
```

## Quick start

1. Copy environment variables and set credentials:

   ```bash
   cp .env.example .env
   ```

2. Run:

   ```bash
   npm start
   ```
   (or `node index.js`)

## Key APIs

- `client.sessions.create({ adapter: 'puppeteer', lambdatestOptions })`
- `client.puppeteer.connect(session)` → Puppeteer `Browser`
- Cleanup: `browser.close()` then `client.sessions.release(session.id)` in `finally`

For more detail and configuration options, see [browser-cloud-puppeteer](../browser-cloud-puppeteer).
