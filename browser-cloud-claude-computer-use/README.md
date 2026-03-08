# Claude Computer Use

Use [@testmuai/browser-cloud](https://www.npmjs.com/package/@testmuai/browser-cloud) with Anthropic’s Claude for vision-based browser automation. The example supports two modes: **Simple** (SDK quick actions + single Claude call for read-only tasks) and **Full** (cloud session + text-based action loop: screenshot → Claude → parse actions → execute → repeat). Control behavior with the `TASK_MODE` environment variable.

## What this example does

- **Simple / auto (read-only):** Uses `client.scrape()` and optionally `client.screenshot()` to get page content (and image), then sends one request to Claude to interpret or summarize. No long-lived session.
- **Full:** Creates a Playwright session, navigates to a URL, then runs a loop: capture screenshot and interactive elements → send to Claude with a system prompt → parse Claude’s text response for action lines (`CLICK|selector`, `TYPE|selector|value`, `GOTO|url`, `SCROLL|direction`, `DONE|summary`) → execute actions on the page via Playwright → repeat until `DONE` or max steps.
- Always cleans up: closes the browser first, then releases the session in a `finally` block.

## Prerequisites

- Node.js 18+
- TestMu AI credentials: `LT_USERNAME`, `LT_ACCESS_KEY` in `.env` — [TestMu AI Browser Cloud](http://testmu.ai/browser-cloud)
- Anthropic API key: `ANTHROPIC_API_KEY` in `.env` — [console.anthropic.com](https://console.anthropic.com)

## Installation

```bash
git clone https://github.com/testmuai/browser-cloud-cookbook.git
cd browser-cloud-cookbook/examples/browser-cloud-claude-computer-use
npm install
```

## Quick start

1. Copy environment variables and set credentials:

   ```bash
   cp .env.example .env
   ```

   Set `LT_USERNAME`, `LT_ACCESS_KEY`, and `ANTHROPIC_API_KEY`. Optionally set `TASK` (e.g. “Go to example.com and tell me the page title”) and `TASK_MODE` (see below).

2. Run:

   ```bash
   npm start
   ```

## Task mode

- `TASK_MODE=simple` — Use SDK quick actions (`scrape` / `screenshot`) and a single Claude call. Best for read-only or simple interpretation tasks.
- `TASK_MODE=full` — Use a cloud session and the text-based action loop (screenshot → Claude → execute actions). Best for multi-step interaction.
- `TASK_MODE=auto` (default) — Choose simple when the task looks read-only, otherwise use full.

You can also set `SDK_INCLUDE_SCREENSHOT=true` in simple/auto mode to send a screenshot to Claude in addition to scraped content.

## Key APIs

- **Simple path:** `client.scrape({ url, format })`, `client.screenshot({ url, ... })` — No session; SDK manages the browser briefly.
- **Full path:** `client.sessions.create()`, `client.playwright.connect(session)` → get `page`; then in the loop: capture screenshot (e.g. `page.screenshot()`) and element list (e.g. `page.evaluate()`), call Claude API with a navigator-style system prompt, parse response for `CLICK|`, `TYPE|`, `GOTO|`, `SCROLL|`, `DONE|`, and execute via `page.click()`, `page.keyboard.type()`, `page.goto()`, etc.
- Cleanup: `browser.close()` then `client.sessions.release(session.id)` in `finally`.

## Cleanup

The example closes the browser first, then calls `client.sessions.release(session.id)` in a `finally` block so the session is always released. See [getting-started](/docs/getting-started.md#5-cleanup) for the recommended pattern.
