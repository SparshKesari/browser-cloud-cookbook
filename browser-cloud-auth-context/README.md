# Auth Context

Reuse authentication state across sessions so you don’t have to log in every time. Capture the current session’s context with `client.context.getContext(page)`, then either inject it into a new page with `client.context.setContext(page, ctx)` or pass it at session creation via `sessionContext`. Useful for tests that need to run as a logged-in user without repeating the login flow.

## What this example does

- **First session:** Creates a session, navigates to a login page (or any page where you “log in”), then calls `client.context.getContext(page)` to capture cookies and storage. Saves the context (e.g. to a variable or file) and closes/releases the session.
- **Second session:** Creates a new session and either:
  - Passes the saved context into `sessions.create({ sessionContext: savedCtx })`, or
  - Connects, opens a page, and calls `client.context.setContext(page, savedCtx)` to restore state
- Navigates to a protected or post-login URL and asserts the user is logged in (e.g. by checking the page content or URL)

The exact flow (login URL, form selectors, protected URL) is customizable in the script.

## Prerequisites

- Node.js 18+
- TestMu AI credentials: `LT_USERNAME`, `LT_ACCESS_KEY` in `.env` — [TestMu AI Browser Cloud](http://testmu.ai/browser-cloud)

## Installation

```bash
git clone https://github.com/testmuai/browser-cloud-cookbook.git
cd browser-cloud-cookbook/examples/browser-cloud-auth-context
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

   The example runs both “capture” and “restore” in one script; adjust URLs and selectors for your app.

## Key APIs

- `client.context.getContext(page)` — Returns a serializable context object (cookies, local storage, etc.) for the current page’s origin. Call after login or after visiting the target site.
- `client.context.setContext(page, ctx)` — Applies a previously saved context to the given page (same origin). Use when you’ve created a session and navigated to the site and want to restore state.
- `client.sessions.create({ sessionContext: ctx })` — Create a session that already has the given context applied (alternative to `setContext` on the first page load).

## Cleanup

Each session closes its browser first, then releases the session in a `finally` block, following the [recommended cleanup pattern](/docs/getting-started.md#5-cleanup).
