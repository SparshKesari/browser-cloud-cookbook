# Browser Cloud + Playwright Starter

This example shows you how to use [@testmuai/browser-cloud](https://www.npmjs.com/package/@testmuai/browser-cloud) with Playwright to run browser automations in the cloud. It includes session management, error handling, and a basic flow you can customize.

## Prerequisites

- Node.js 18+
- TestMu AI credentials: `LT_USERNAME`, `LT_ACCESS_KEY` in `.env` — [TestMu AI Browser Cloud](http://testmu.ai/browser-cloud)

## Installation

Clone the cookbook, navigate to this example, and install dependencies:

```bash
git clone https://github.com/testmuai/browser-cloud-cookbook.git
cd browser-cloud-cookbook/examples/browser-cloud-playwright
npm install
```

## Quick start

The script in `index.ts` shows you how to:

- Create and manage a Browser Cloud session with `adapter: 'playwright'`
- Connect Playwright to the session via `client.playwright.connect(session)` (returns `{ browser, context, page }`)
- Navigate to a website and read the page title
- Handle errors and cleanup with a `finally` block
- Use `lambdatestOptions` for browser, OS, video, and console logging

To run it:

1. Create a `.env` file in this directory:

```bash
cp .env.example .env
```

2. Set `LT_USERNAME` and `LT_ACCESS_KEY` in `.env`. Get your credentials at [TestMu AI Browser Cloud](http://testmu.ai/browser-cloud).

3. Run:

```bash
npm start
```

## Key APIs

- `client.sessions.create({ adapter: 'playwright', lambdatestOptions })`
- `client.playwright.connect(session)` → `{ browser, context, page }`
- `client.sessions.release(session.id)` in `finally`

## Configuration

You can customize the cloud session with `lambdatestOptions`:

```typescript
lambdatestOptions: {
  browserName: 'Chrome',
  browserVersion: 'latest',
  platformName: 'Windows 11',
  'LT:Options': {
    username: process.env.LT_USERNAME,
    accessKey: process.env.LT_ACCESS_KEY,
    video: true,
    console: true,
  },
}
```

## Cleanup

The example uses a `try/finally` block: close the browser first, then release the session so it is always freed (see [getting-started](/docs/getting-started.md#5-cleanup)):

```typescript
try {
  // Your automation
} finally {
  if (browser) await browser.close();
  if (session) await client.sessions.release(session.id);
}
```
