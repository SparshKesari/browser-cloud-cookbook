# Credential Injection

Store credentials securely in TestMu AI and have them auto-injected into login forms when the browser hits a matching origin. This example registers a username/password with `client.credentials.create()`, creates a session with `credentials: {}`, and navigates to a login page so the built-in extension can fill the form. Useful for automated logins without hardcoding secrets in your script.

## What this example does

- Registers credentials for `https://demo.testfire.net` with `client.credentials.create({ origin, value: { username, password } })`
- Creates a session with `sessions.create({ credentials: {} })` so the credential extension is active
- Navigates to the demo login page; the extension auto-fills the form
- Closes the browser and releases the session in `finally`

The demo site (demo.testfire.net) is used for illustration; replace with your app’s login URL and origin.

## Prerequisites

- Node.js 18+
- TestMu AI credentials: `LT_USERNAME`, `LT_ACCESS_KEY` in `.env` — [TestMu AI Browser Cloud](http://testmu.ai/browser-cloud)

## Installation

```bash
git clone https://github.com/testmuai/browser-cloud-cookbook.git
cd browser-cloud-cookbook/examples/browser-cloud-credentials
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

   The script creates the credential (ignores “already exists” if re-run), opens the login page, and waits briefly for the extension to fill the form.

## Key APIs

- `client.credentials.create({ origin, value: { username, password } })` — Register credentials for an origin. Store real secrets in env or a vault; don’t commit them.
- `client.sessions.create({ credentials: {} })` — Enable credential injection for this session (extension will fill matching login forms).

## Security

Use a secrets manager or environment variables for production credentials. The example uses a public demo site; for your own origin, restrict who can create credentials and always use HTTPS.
