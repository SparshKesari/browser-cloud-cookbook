# Stealth Mode

Reduce bot detection by humanizing interactions and randomizing browser fingerprints. Use `stealthConfig` when creating a session to enable `humanizeInteractions`, `randomizeUserAgent`, and `randomizeViewport`. The SDK applies multiple fingerprint mitigations so automated sessions look more like real users — useful for scraping or testing on sites with anti-bot measures.

## What this example does

- Creates a session with `stealthConfig: { humanizeInteractions: true, randomizeUserAgent: true, randomizeViewport: true }`
- Connects with Playwright and navigates to a page
- Prints the page title and closes the browser, then releases the session in `finally`

You can combine stealth with any adapter (Playwright, Puppeteer, Selenium).

## Prerequisites

- Node.js 18+
- TestMu AI credentials: `LT_USERNAME`, `LT_ACCESS_KEY` in `.env` — [TestMu AI Browser Cloud](http://testmu.ai/browser-cloud)

## Installation

```bash
git clone https://github.com/testmuai/browser-cloud-cookbook.git
cd browser-cloud-cookbook/examples/browser-cloud-stealth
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

## Key APIs

- `client.sessions.create({ stealthConfig, ... })` — `stealthConfig` options include:
  - `humanizeInteractions` — More human-like timing and behavior for clicks and typing
  - `randomizeUserAgent` — Randomize the User-Agent string
  - `randomizeViewport` — Randomize viewport dimensions within a range

The SDK applies additional fingerprint mitigations under the hood (e.g. WebDriver detection, plugins, etc.).

## Cleanup

The example closes the browser first, then releases the session in a `finally` block, following the [recommended cleanup pattern](/docs/getting-started.md#5-cleanup).
