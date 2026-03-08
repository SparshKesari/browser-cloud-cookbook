# Cross-Browser Testing

Run the same test across multiple browsers (e.g. Chrome, Firefox, Safari) in parallel. Each run uses the same test logic but different `lambdatestOptions` (browser name, version, OS). Use `Promise.all()` to launch sessions concurrently and collect results — ideal for compatibility checks or smoke tests across browser matrix.

## What this example does

- Defines a small matrix of browser configs (e.g. Chrome on Windows 11, Firefox on macOS, Safari on macOS)
- For each config, creates a session with `client.sessions.create({ adapter, lambdatestOptions })`, connects (Playwright or Puppeteer), runs the same test steps (e.g. navigate, get title), then closes and releases
- Runs all sessions in parallel with `Promise.all()` and reports pass/fail (or aggregates titles) per browser

## Prerequisites

- Node.js 18+
- TestMu AI credentials: `LT_USERNAME`, `LT_ACCESS_KEY` in `.env` — [TestMu AI Browser Cloud](http://testmu.ai/browser-cloud)

## Installation

```bash
git clone https://github.com/testmuai/browser-cloud-cookbook.git
cd browser-cloud-cookbook/examples/browser-cloud-cross-browser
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

   You’ll see results (e.g. page titles or pass/fail) for each browser in the matrix.

## Key APIs

- `client.sessions.create({ adapter, lambdatestOptions })` — Use different `lambdatestOptions.browserName`, `browserVersion`, and `platformName` per run to target Chrome, Firefox, Safari, Edge, etc.
- `Promise.all(sessions.map(...))` — Run the same test logic for each session in parallel; aggregate results or fail fast as needed.

## Cleanup

Each session closes its browser first, then releases the session (e.g. in a `finally` or in the map callback), following the [recommended cleanup pattern](/docs/getting-started.md#5-cleanup).
