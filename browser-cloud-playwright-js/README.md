# Browser Cloud + Playwright (JavaScript)

Same flow as [browser-cloud-playwright](../browser-cloud-playwright) but in plain JavaScript (no TypeScript or build step). Use this if you prefer CommonJS/ESM and `node index.js` over TypeScript.

## What this example does

- Creates a Browser Cloud session with `adapter: 'playwright'`
- Connects via `client.playwright.connect(session)` to get `{ browser, context, page }`
- Navigates to a URL and prints the page title
- Closes the browser and releases the session in a `finally` block

## Prerequisites

- Node.js 18+
- TestMu AI credentials: `LT_USERNAME`, `LT_ACCESS_KEY` in `.env` — [TestMu AI Browser Cloud](http://testmu.ai/browser-cloud)

## Installation

```bash
git clone https://github.com/testmuai/browser-cloud-cookbook.git
cd browser-cloud-cookbook/examples/browser-cloud-playwright-js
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
   (or `node index.js` if the script is configured that way)

## Key APIs

- `client.sessions.create({ adapter: 'playwright', lambdatestOptions })`
- `client.playwright.connect(session)` → `{ browser, context, page }`
- Cleanup: `browser.close()` then `client.sessions.release(session.id)` in `finally`

For more detail and configuration options, see [browser-cloud-playwright](../browser-cloud-playwright).
