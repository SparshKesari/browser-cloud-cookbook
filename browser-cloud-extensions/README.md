# Chrome Extensions

Load one or more Chrome extensions into a cloud browser session. Register an extension with `client.extensions.register()` (using a public .zip URL), then pass the returned extension ID into `sessions.create({ extensionIds })`. Useful for ad blockers, auth helpers, or any extension your tests depend on.

## What this example does

- If `EXTENSION_CLOUD_URL` is set: registers the extension with `client.extensions.register({ name, version, cloudUrl })`, creates a session with `extensionIds: [ext.id]`, and navigates to a page with the extension loaded
- If not set: creates a session without an extension and runs a minimal flow so you can run the example without providing a real extension URL

Extensions persist once registered; you can reuse the same `extensionIds` across sessions.

## Prerequisites

- Node.js 18+
- TestMu AI credentials: `LT_USERNAME`, `LT_ACCESS_KEY` in `.env` — [TestMu AI Browser Cloud](http://testmu.ai/browser-cloud)
- Optional: a publicly accessible .zip URL of a Chrome extension (e.g. from a CDN or S3) to set as `EXTENSION_CLOUD_URL`

## Installation

```bash
git clone https://github.com/testmuai/browser-cloud-cookbook.git
cd browser-cloud-cookbook/examples/browser-cloud-extensions
npm install
```

## Quick start

1. Copy environment variables and set credentials:

   ```bash
   cp .env.example .env
   ```

2. (Optional) Set `EXTENSION_CLOUD_URL` to a public .zip URL of your extension.

3. Run:

   ```bash
   npm start
   ```

## Key APIs

- `client.extensions.register({ name, version, cloudUrl })` — Registers an extension; returns an object with an `id` (or similar) to use in `extensionIds`. The extension is fetched from `cloudUrl` (must be a .zip).
- `client.sessions.create({ extensionIds: [ext.id], ... })` — Launches the session with the given extensions loaded.

## Cleanup

The example closes the browser first, then releases the session in a `finally` block, following the [recommended cleanup pattern](/docs/getting-started.md#5-cleanup).
