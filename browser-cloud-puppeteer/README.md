# Browser Cloud + Puppeteer Starter

This example shows you how to use [@testmuai/browser-cloud](https://www.npmjs.com/package/@testmuai/browser-cloud) with Puppeteer to run browser automations in the cloud. It includes session creation, CDP connect, navigation, data extraction, and proper cleanup.

## Prerequisites

- Node.js 18+
- TestMu AI credentials: `LT_USERNAME`, `LT_ACCESS_KEY` in `.env` — [TestMu AI Browser Cloud](http://testmu.ai/browser-cloud)

## Installation

Clone the cookbook, navigate to this example, and install dependencies:

```bash
git clone https://github.com/testmuai/browser-cloud-cookbook.git
cd browser-cloud-cookbook/examples/browser-cloud-puppeteer
npm install
```

## Quick start

The script in `index.ts` shows you how to:

- Create a Browser Cloud session with `adapter: 'puppeteer'`
- Connect via `client.puppeteer.connect(session)` to get a Puppeteer `Browser` instance
- Navigate to Hacker News and extract top story titles
- Use `session.sessionViewerUrl` to watch the run live
- Close the browser and release the session in a `finally` block

To run it:

1. Create a `.env` file: `cp .env.example .env`
2. Set `LT_USERNAME` and `LT_ACCESS_KEY` (get them at [TestMu AI Browser Cloud](http://testmu.ai/browser-cloud))
3. Run: `npm start`

## Key APIs

- `client.sessions.create({ adapter: 'puppeteer', lambdatestOptions })`
- `client.puppeteer.connect(session)` → Puppeteer `Browser`
- `client.sessions.release(session.id)` in `finally`

## Cleanup

Close the browser first, then release the session in `finally` so it is always freed (see [getting-started](/docs/getting-started.md#5-cleanup)):

```typescript
try {
  // Your automation
} finally {
  if (browser) await browser.close();
  if (session) await client.sessions.release(session.id);
}
```
