# Browser Cloud + Selenium

Use [@testmuai/browser-cloud](https://www.npmjs.com/package/@testmuai/browser-cloud) with Selenium WebDriver to run browser automation in the cloud. Create a session with `adapter: 'selenium'`, connect with `client.selenium.connect(session)` to get a standard WebDriver instance, then use `driver.get()`, `driver.findElement()`, and other Selenium APIs as usual. The example includes proper cleanup: close the driver first, then release the session.

## What this example does

- Creates a Browser Cloud session with `adapter: 'selenium'`
- Connects via `client.selenium.connect(session)` to get a Selenium WebDriver
- Navigates to a URL and prints the page title
- In a `finally` block: quits the driver, then releases the session

## Prerequisites

- Node.js 18+
- TestMu AI credentials: `LT_USERNAME`, `LT_ACCESS_KEY` in `.env` — [TestMu AI Browser Cloud](http://testmu.ai/browser-cloud)
- Selenium WebDriver: `npm install selenium-webdriver` (or use the example’s dependencies)

## Installation

```bash
git clone https://github.com/testmuai/browser-cloud-cookbook.git
cd browser-cloud-cookbook/examples/browser-cloud-selenium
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

- `client.sessions.create({ adapter: 'selenium', lambdatestOptions })` — Create a cloud session for Selenium.
- `client.selenium.connect(session)` — Returns a Selenium WebDriver instance (use `driver.get()`, `driver.findElement()`, etc.).
- Cleanup: `await driver.quit()` then `await client.sessions.release(session.id)` in `finally`.

## Configuration

You can change browser and OS via `lambdatestOptions` (e.g. `browserName`, `browserVersion`, `platformName`). The example uses Chrome on Windows 11 with video and console logging enabled.
