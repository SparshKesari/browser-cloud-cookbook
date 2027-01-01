# TestMu AI Browser Cloud Cookbook

**Web browser  for AI agents.** A collection of runnable examples and patterns for [TestMu AI Browser Cloud](http://testmu.ai/browser-cloud) — scalable, headless browser sessions in the cloud that work with Playwright, Puppeteer, Selenium, and AI agent frameworks.

[![TestMu AI Browser Cloud](https://img.shields.io/badge/TestMu%20AI-Browser%20Cloud-0066FF?style=flat&logo=data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTIgMkw0IDdoMTZMMTIgMnptMCA2TDRWMTloMTZ2LTExTDEyIDh6IiBmaWxsPSIjMDA2NkZGIi8+PC9zdmc+)](http://testmu.ai/browser-cloud) [![npm](https://img.shields.io/npm/v/@testmuai/browser-cloud)](https://www.npmjs.com/package/@testmuai/browser-cloud) [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

---

## What is TestMu AI Browser Cloud?

[TestMu AI Browser Cloud](http://testmu.ai/browser-cloud) provides **cloud-hosted browsers** you control via the [`@testmuai/browser-cloud`](https://www.npmjs.com/package/@testmuai/browser-cloud) SDK. Use it to:

- **Run browser automation** (Playwright, Puppeteer, Selenium) in the cloud — no local browser or driver setup.
- **Power AI agents** with real browsers: scrape, screenshot, click, type, and navigate so your LLM-based agents can complete tasks on the web.
- **Scale** with parallel sessions, multiple browser/OS combinations, and optional tunnels to your localhost or staging.

This cookbook is a set of **copy-paste-ready examples** for common workflows: quick scrape/screenshot, full session automation, AI computer-use (Claude, OpenAI, Gemini), auth persistence, extensions, stealth, and more.

---

## Quick start

1. **Get credentials** at [TestMu AI Browser Cloud](http://testmu.ai/browser-cloud) (sign up for `LT_USERNAME` and `LT_ACCESS_KEY`).

2. **Clone the cookbook** and run any example:

   ```bash
   git clone https://github.com/testmuai/browser-cloud-cookbook.git
   cd browser-cloud-cookbook
   ```

3. **Pick an example** (each has its own `package.json` and README):

   ```bash
   cd browser-cloud-quick-actions
   cp .env.example .env
   # Edit .env: set LT_USERNAME and LT_ACCESS_KEY
   npm install
   npm start
   ```

That’s it. The **quick-actions** example uses one-line `scrape`, `screenshot`, and `pdf` with no session management. For full browser control, use **browser-cloud-playwright** or **browser-cloud-puppeteer**.

---

## Examples

Each example lives in its own directory. Clone the repo, then `cd` into the one you need and follow its README.

### Core automation

| Example | Description |
|--------|-------------|
| [**browser-cloud-playwright**](./browser-cloud-playwright) | Playwright in the cloud: create session, connect, navigate, close & release. |
| [**browser-cloud-puppeteer**](./browser-cloud-puppeteer) | Same with Puppeteer: connect, extract data, cleanup. |
| [**browser-cloud-selenium**](./browser-cloud-selenium) | Selenium WebDriver in the cloud. |
| [**browser-cloud-playwright-js**](./browser-cloud-playwright-js) | Playwright example in plain JavaScript (no TypeScript). |
| [**browser-cloud-puppeteer-js**](./browser-cloud-puppeteer-js) | Puppeteer example in plain JavaScript. |

### Quick actions (no session)

| Example | Description |
|--------|-------------|
| [**browser-cloud-quick-actions**](./browser-cloud-quick-actions) | One-line `scrape()`, `screenshot()`, `pdf()` — SDK manages the browser. |
| [**browser-cloud-bulk-scrape**](./browser-cloud-bulk-scrape) | Parallel scraping with `Promise.allSettled()`. |

### AI agents & computer use

| Example | Description |
|--------|-------------|
| [**browser-cloud-claude-computer-use**](./browser-cloud-claude-computer-use) | Claude vision loop: screenshot → Claude → execute actions (click, type, scroll). |
| [**browser-cloud-openai-computer-use**](./browser-cloud-openai-computer-use) | OpenAI vision + Browser Cloud screenshot and analysis. |
| [**browser-cloud-gemini-computer-use**](./browser-cloud-gemini-computer-use) | Google Gemini + Browser Cloud for vision-based automation. |
| [**browser-cloud-magnitude**](./browser-cloud-magnitude) | Magnitude agent with a cloud Playwright page. |
| [**browser-cloud-crewai**](./browser-cloud-crewai) | CrewAI agent (Python) with a custom tool that opens a cloud Chrome page over CDP. |

### Session & configuration

| Example | Description |
|--------|-------------|
| [**browser-cloud-session**](./browser-cloud-session) | Full session options: video, console, network, timezone, geo, resolution. |
| [**browser-cloud-tunnel**](./browser-cloud-tunnel) | Access localhost from the cloud browser (tunnel). |
| [**browser-cloud-credentials**](./browser-cloud-credentials) | Credential injection for automated login. |
| [**browser-cloud-extensions**](./browser-cloud-extensions) | Load Chrome extensions in a session. |
| [**browser-cloud-stealth**](./browser-cloud-stealth) | Stealth mode: humanize interactions, randomize fingerprint. |
| [**browser-cloud-auth-context**](./browser-cloud-auth-context) | Reuse auth across sessions (get/set context). |
| [**browser-cloud-profiles**](./browser-cloud-profiles) | Persistent browser profiles (cookies, storage). |
| [**browser-cloud-files**](./browser-cloud-files) | Upload/download files in a session. |

### Testing at scale

| Example | Description |
|--------|-------------|
| [**browser-cloud-cross-browser**](./browser-cloud-cross-browser) | Same test on Chrome, Firefox, Safari in parallel. |
| [**browser-cloud-parallel-browsers**](./browser-cloud-parallel-browsers) | Run the same flow on multiple browser/OS combos at once. |

---

## Requirements

- **Node.js** 18+
- **TestMu AI account** — [Get credentials](http://testmu.ai) and set `LT_USERNAME` and `LT_ACCESS_KEY` in each example’s `.env`.

Some examples need extra keys (e.g. `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `GEMINI_API_KEY`); see the example’s README and `.env.example`.

---

## Documentation

- **Product & signup:** [TestMu AI Browser Cloud](http://testmu.ai/browser-cloud)
- **NPM package:** [@testmuai/browser-cloud](https://www.npmjs.com/package/@testmuai/browser-cloud)
---

## Contributing

We welcome contributions: new examples, fixes, and docs improvements. Please read [CONTRIBUTING.md](./CONTRIBUTING.md) and our [Code of Conduct](./CODE_OF_CONDUCT.md) before opening a pull request.

- [Open an issue](https://github.com/testmuai/browser-cloud-cookbook/issues)
- [Submit a pull request](https://github.com/testmuai/browser-cloud-cookbook/pulls)

---

## License

This project is open source under the [MIT License](./LICENSE).

