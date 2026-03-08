# File Transfer

Upload files from your machine into a cloud session and download files from the session back to local. Use `client.files.uploadToSession()` to inject a local file (e.g. for upload forms or test fixtures) and `client.files.downloadFromSession()` to pull a file from the browser (e.g. after triggering a download). Useful for tests that depend on specific files or need to assert on generated downloads.

## What this example does

- Creates a Playwright session and connects to it
- **Upload:** Calls `client.files.uploadToSession(sessionId, buffer, filename)` so the file is available inside the session (e.g. for a file input or drag-and-drop)
- **Download:** After triggering a download in the browser (or navigating to a file URL), calls `client.files.downloadFromSession(sessionId, url)` to retrieve the file content locally
- Closes the browser and releases the session in a `finally` block

The exact flow (which URL to download, which file to upload) is customizable in the script.

## Prerequisites

- Node.js 18+
- TestMu AI credentials: `LT_USERNAME`, `LT_ACCESS_KEY` in `.env` — [TestMu AI Browser Cloud](http://testmu.ai/browser-cloud)

## Installation

```bash
git clone https://github.com/testmuai/browser-cloud-cookbook.git
cd browser-cloud-cookbook/examples/browser-cloud-files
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

- `client.files.uploadToSession(sessionId, buffer, filename)` — Upload a file (as a Buffer) into the session. The file is then available to the browser (e.g. for `<input type="file">` or download links).
- `client.files.downloadFromSession(sessionId, url)` — Download a file from the session by URL (e.g. a blob or document URL). Returns the file content so you can save or assert on it locally.

## Cleanup

The example closes the browser first, then releases the session in a `finally` block, following the [recommended cleanup pattern](/docs/getting-started.md#5-cleanup).
