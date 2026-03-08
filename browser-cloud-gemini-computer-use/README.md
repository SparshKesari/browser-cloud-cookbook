# Browser Cloud + Gemini Computer Use

This example shows you how to use [@testmuai/browser-cloud](https://www.npmjs.com/package/@testmuai/browser-cloud) with Google Gemini for vision-based browser automation. It captures a screenshot via `client.sessions.computer()`, sends it to Gemini, and uses the model’s response for analysis or downstream actions.

## Installation

Clone the cookbook, navigate to this example, and install dependencies:

```bash
git clone https://github.com/testmuai/browser-cloud-cookbook.git
cd browser-cloud-cookbook/examples/browser-cloud-gemini-computer-use
npm install
```

## Quick start

The script demonstrates:

- Creating a Browser Cloud session with Playwright
- Taking a screenshot with `client.sessions.computer(session.id, page, { action: 'screenshot' })` to get a `base64_image`
- Sending the image and a task prompt to Gemini via `@google/generative-ai`
- Printing the model’s description of the page
- Releasing the session in a `finally` block

To run it:

1. Copy `.env.example` to `.env` and set:

   - `LT_USERNAME` and `LT_ACCESS_KEY` (from [TestMu AI Browser Cloud](http://testmu.ai/browser-cloud))
   - `GEMINI_API_KEY` (from [Google AI Studio](https://aistudio.google.com/apikey))

2. Optionally set `TASK` to a custom prompt (default: describe what you see on the page).

3. Run:

```bash
npm start
```

## Key APIs

- `client.sessions.create({ adapter: 'playwright', lambdatestOptions })`
- `client.sessions.computer(session.id, page, { action: 'screenshot' })` → `{ base64_image }`
- `client.sessions.release(session.id)` in `finally`

## Extending the loop

For a full agentic loop (like the Claude/OpenAI computer-use examples), you would:

1. Call `sessions.computer(..., { action: 'screenshot' })`.
2. Send the image and task to Gemini.
3. Parse the model’s response for actions (e.g. click, type).
4. Call `sessions.computer(..., { action: 'click', coordinate: [x, y] })` or `{ action: 'type', text: '...' }`.
5. Repeat until the task is done.

This example focuses on the screenshot + Gemini analysis step; you can add action execution using the same `sessions.computer()` API.

## Cleanup

The example closes the browser first, then calls `client.sessions.release(session.id)` in a `finally` block, following the [recommended cleanup pattern](/docs/getting-started.md#5-cleanup).
