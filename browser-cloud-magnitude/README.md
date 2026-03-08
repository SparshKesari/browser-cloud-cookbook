# Magnitude Agent with Browser Cloud

Use [@testmuai/browser-cloud](https://www.npmjs.com/package/@testmuai/browser-cloud) with [Magnitude](https://github.com/magnitude-ai/magnitude) (or equivalent) to run natural-language browser tasks in the cloud. Create a session, connect with Playwright to get a `page`, then pass that page to Magnitude’s `startBrowserAgent()` (or similar). The agent performs high-level tasks and can return structured output (e.g. via Zod). This example demonstrates the integration pattern; you may need to install `magnitude-core` or the specific Magnitude package when available.

## What this example does

- Creates a Browser Cloud session with `adapter: 'playwright'`
- Connects with `client.playwright.connect(session)` to get `{ browser, context, page }`
- Passes the `page` to Magnitude’s browser agent (e.g. `startBrowserAgent(page, { task: '...' })`) so the agent controls the cloud browser
- Optionally captures structured output (e.g. extracted data) from the agent
- Closes the browser and releases the session in a `finally` block

## Prerequisites

- Node.js 18+
- TestMu AI credentials: `LT_USERNAME`, `LT_ACCESS_KEY` in `.env` — [TestMu AI Browser Cloud](http://testmu.ai/browser-cloud)
- Magnitude (or equivalent) package when available — see Magnitude docs for installation

## Installation

```bash
git clone https://github.com/testmuai/browser-cloud-cookbook.git
cd browser-cloud-cookbook/examples/browser-cloud-magnitude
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

   If Magnitude isn’t installed yet, the example may show the intended integration pattern in code comments or a minimal stub.

## Key APIs

- `client.sessions.create({ adapter: 'playwright', lambdatestOptions })` — Create a cloud session.
- `client.playwright.connect(session)` → `{ browser, context, page }` — Pass `page` to Magnitude.
- Magnitude’s browser agent API (e.g. `startBrowserAgent(page, options)`) — Runs NL tasks and can return structured (e.g. Zod) results.

## Cleanup

The example closes the browser first, then releases the session in a `finally` block, following the [recommended cleanup pattern](/docs/getting-started.md#5-cleanup).
