# Parallel Browsers

Run the same test across multiple browser/OS combinations (e.g. Chrome, Firefox, Safari, Edge, Chrome Mobile) at the same time using `Promise.all()`. The example launches one session per configuration, runs the same test steps in each, then aggregates pass/fail and prints session viewer links so you can inspect any run. Use this for fast cross-browser or cross-device smoke tests.

## What this example does

- Defines a list of browser configs (e.g. 5: Chrome, Firefox, Safari, Edge, Chrome Mobile) with appropriate `lambdatestOptions`
- Creates a session for each config, connects (e.g. Playwright), runs the same test (e.g. navigate to a URL, assert title or content), then closes the browser and releases the session
- Runs all sessions in parallel with `Promise.all()` (or `Promise.allSettled()` to tolerate partial failures)
- Logs overall pass/fail count and `sessionViewerUrl` (or `debugUrl`) for each run so you can open failed runs in the dashboard

## Prerequisites

- Node.js 18+
- TestMu AI credentials: `LT_USERNAME`, `LT_ACCESS_KEY` in `.env` — [TestMu AI Browser Cloud](http://testmu.ai/browser-cloud)

## Installation

```bash
git clone https://github.com/testmuai/browser-cloud-cookbook.git
cd browser-cloud-cookbook/examples/browser-cloud-parallel-browsers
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

   Check the console for per-browser results and viewer links.

## Key APIs

- `client.sessions.create({ adapter, lambdatestOptions })` — One call per browser/OS combo; use different `browserName`, `platformName`, and optionally `deviceName` for mobile.
- `Promise.all()` / `Promise.allSettled()` — Execute the same test for each session in parallel; aggregate results and session URLs.

## Cleanup

Each session closes its browser first, then releases the session, following the [recommended cleanup pattern](/docs/getting-started.md#5-cleanup).
