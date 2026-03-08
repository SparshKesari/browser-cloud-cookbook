# OpenAI Computer Use

Use [@testmuai/browser-cloud](https://www.npmjs.com/package/@testmuai/browser-cloud) with OpenAI vision models for browser automation. This example creates a cloud session, captures a screenshot via `client.sessions.computer()`, sends the image to the OpenAI API (e.g. gpt-4o), and prints the model’s response. You can extend it into a full agent loop (screenshot → model → click/type) using the same computer API.

## What this example does

- Creates a Browser Cloud session with Playwright
- Navigates to a URL and takes a screenshot with `client.sessions.computer(session.id, page, { action: 'screenshot' })`
- Sends the base64 image and a task prompt to OpenAI’s chat completions API (vision)
- Prints the assistant’s reply and releases the session (browser closed first, then session)

## Prerequisites

- Node.js 18+
- TestMu AI credentials: `LT_USERNAME`, `LT_ACCESS_KEY` in `.env` — [TestMu AI Browser Cloud](http://testmu.ai/browser-cloud)
- OpenAI API key: `OPENAI_API_KEY` in `.env` — [platform.openai.com](https://platform.openai.com/api-keys)

## Installation

```bash
git clone https://github.com/testmuai/browser-cloud-cookbook.git
cd browser-cloud-cookbook/examples/browser-cloud-openai-computer-use
npm install
```

## Quick start

1. Copy environment variables and set credentials:

   ```bash
   cp .env.example .env
   ```

   Set `LT_USERNAME`, `LT_ACCESS_KEY`, and `OPENAI_API_KEY`.

2. Optionally set `TASK` to a custom prompt (default: “Go to example.com and tell me the page title.”).

3. Run:

   ```bash
   npm start
   ```

## Key APIs

- `client.sessions.create({ adapter: 'playwright', lambdatestOptions })` — Create a cloud session.
- `client.playwright.connect(session)` — Get `{ browser, context, page }`.
- `client.sessions.computer(session.id, page, { action: 'screenshot' })` — Returns `{ base64_image }` for the current viewport.
- For a full loop: use `action: 'click'` with `coordinate: [x, y]` or `action: 'type'` with `text` (see [browser-cloud-claude-computer-use](../browser-cloud-claude-computer-use) for a workflow-style loop).

## Cleanup

The example closes the browser first, then calls `client.sessions.release(session.id)` in a `finally` block so the session is always released. See [getting-started](/docs/getting-started.md#5-cleanup) for the recommended pattern.
