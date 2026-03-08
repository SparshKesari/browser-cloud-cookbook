# Localhost Tunnel

Run cloud browsers that can reach your machine’s `http://localhost` (or internal staging servers). The SDK uses TestMu AI’s tunnel so the remote browser can load pages served on your machine. Use this for testing local dev servers, staging, or any service that isn’t publicly reachable.

## What this example does

- Creates a session with `tunnel: true` and an optional `tunnelName` so the cloud browser can access your host
- Connects with Playwright and navigates to a URL that points at localhost (e.g. `http://localhost:3000`)
- Prints the page title and closes the browser, then releases the session in `finally`

You must have a server listening on the port used in the script (e.g. 3000); start it in another terminal before running the example.

## Prerequisites

- Node.js 18+
- TestMu AI credentials: `LT_USERNAME`, `LT_ACCESS_KEY` in `.env` — [TestMu AI Browser Cloud](http://testmu.ai/browser-cloud)
- A local server running on the port you use in the script (e.g. `npx serve .` or your app on port 3000)

## Installation

```bash
git clone https://github.com/testmuai/browser-cloud-cookbook.git
cd browser-cloud-cookbook/examples/browser-cloud-tunnel
npm install
```

## Quick start

1. Copy environment variables and set credentials:

   ```bash
   cp .env.example .env
   ```

2. Start a local server (e.g. on port 3000). In another terminal:

   ```bash
   npx serve -l 3000
   ```

3. Run the example (it will open `http://localhost:3000` from the cloud browser):

   ```bash
   npm start
   ```

   Change the URL in `index.ts` if your app runs on a different port or path.

## Key APIs

- `client.sessions.create({ tunnel: true, tunnelName?, lambdatestOptions })` — Enables the TestMu AI tunnel so the cloud browser can reach your machine. Use `tunnelName` to reuse a named tunnel if needed.

## Cleanup

The example closes the browser first, then releases the session in a `finally` block, following the [recommended cleanup pattern](/docs/getting-started.md#5-cleanup).
