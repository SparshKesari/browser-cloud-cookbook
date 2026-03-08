# Full Cloud Session

Demonstrates a full-featured cloud session with video recording, console logs, network capture, timezone, geolocation, and custom resolution. Use this when you need maximum observability (e.g. debugging, compliance, or demos) and want to see how to set `lambdatestOptions` for live viewer and dashboard URLs.

## What this example does

- Creates a Playwright session with extended `lambdatestOptions`: video, console, network, timezone (`Asia/Kolkata`), geoLocation (`IN`), resolution (`1920x1080`), and a custom browser/OS (e.g. Safari on macOS Sonoma)
- Logs `session.sessionViewerUrl` (live stream) and `session.debugUrl` (TestMu AI dashboard)
- Navigates to a page and prints the title
- Closes the browser and releases the session in a `finally` block

## Prerequisites

- Node.js 18+
- TestMu AI credentials: `LT_USERNAME`, `LT_ACCESS_KEY` in `.env` — [TestMu AI Browser Cloud](http://testmu.ai/browser-cloud)

## Installation

```bash
git clone https://github.com/testmuai/browser-cloud-cookbook.git
cd browser-cloud-cookbook/examples/browser-cloud-session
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

   Open the printed `sessionViewerUrl` to watch the run live; use `debugUrl` for the full dashboard.

## Key APIs

- `client.sessions.create({ adapter: 'playwright', lambdatestOptions })` — Use `lambdatestOptions` to set:
  - `'LT:Options': { video: true, console: true, network: true, timezone, geoLocation, resolution }`
  - Top-level: `platformName`, `browserName`, `browserVersion` for different browsers/OSes
- `session.sessionViewerUrl` — Live viewer link.
- `session.debugUrl` — TestMu AI dashboard link.

## Cleanup

The example closes the browser first, then calls `client.sessions.release(session.id)` in `finally`, following the [recommended cleanup pattern](/docs/getting-started.md#5-cleanup).
