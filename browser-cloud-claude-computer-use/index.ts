import 'dotenv/config';
import Anthropic from '@anthropic-ai/sdk';
import { Browser } from '@testmuai/browser-cloud';

const task = process.env.TASK ?? 'Go to example.com and tell me the page title. Reply with TASK_COMPLETED: and the title.';

/** TASK_MODE: simple = SDK scrape/screenshot only (+ optional one Claude call). full = session + AI computer use. auto = use simple when task needs no interaction. */
const TASK_MODE = (process.env.TASK_MODE ?? 'auto') as 'simple' | 'full' | 'auto';

const INTERACTION_VERBS = /\b(click|type|submit|fill|enter|press|scroll|navigate|go to|open|select|check|tick)\b/i;

function extractUrl(t: string): string {
  const m = t.match(/https?:\/\/[^\s]+/);
  return m ? m[0].replace(/[.,)]+$/, '') : 'https://example.com';
}

function isReadOnlyTask(t: string): boolean {
  return !INTERACTION_VERBS.test(t);
}

/** Use SDK built-ins (scrape, screenshot) and optionally one Claude call. No session. */
async function runWithSdkOnly(
  client: InstanceType<typeof Browser>,
  anthropic: Anthropic,
  url: string,
  userTask: string
): Promise<boolean> {
  console.log('Using SDK quick actions (scrape/screenshot) — no session.');
  const scraped = await client.scrape({ url, format: 'markdown' });
  const title = scraped.title ?? '';
  const content = scraped.content ?? scraped.markdown ?? '';

  // Trivial case: only asking for title
  if (/\b(title|page title)\b/i.test(userTask) && !/\b(summarize|describe|what's on)\b/i.test(userTask)) {
    console.log('TASK_COMPLETED:', title || '(no title)');
    return true;
  }

  // Send scraped content to Claude for interpretation (optionally with screenshot)
  const includeScreenshot = process.env.SDK_INCLUDE_SCREENSHOT !== '0';
  let imageData: string | null = null;
  if (includeScreenshot) {
    const shot = await client.screenshot({ url, fullPage: false, format: 'png' });
    const raw = shot && typeof shot === 'object' && 'data' in shot ? (shot as { data: Buffer }).data : shot;
    if (raw) imageData = Buffer.isBuffer(raw) ? raw.toString('base64') : String(raw);
  }

  const contentBlocks: Array<{ type: 'text'; text: string } | { type: 'image'; source: { type: 'base64'; media_type: 'image/png'; data: string } }> = [
    {
      type: 'text',
      text: `Task: ${userTask}\n\nPage URL: ${url}\nPage title: ${title}\n\nScraped content (markdown):\n${content.slice(0, 15000)}\n\nReply with TASK_COMPLETED: and your answer.`,
    },
  ];
  if (imageData) contentBlocks.push({ type: 'image', source: { type: 'base64', media_type: 'image/png', data: imageData } });

  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 4096,
    messages: [{ role: 'user', content: contentBlocks }],
  });

  const responseBlocks = Array.isArray(response.content) ? response.content : [];
  const text = responseBlocks
    .filter((b): b is { type: 'text'; text: string } => b.type === 'text')
    .map((b) => b.text)
    .join('');
  if (text) {
    console.log(text.includes('TASK_COMPLETED:') ? text : `TASK_COMPLETED: ${text}`);
    return true;
  }
  return false;
}

// --- Workflow-style session loop (same pattern as sdk ai agent /workflows/agent.ts) ---
// Uses text-based actions (DONE|, CLICK|, TYPE|, GOTO|, SCROLL|) + elements list + screenshot; no tool_use.

interface PageElement {
  index: number;
  tag: string;
  text: string;
  href?: string;
  placeholder?: string;
  role?: string;
  selector: string;
}

const NAVIGATOR_SYSTEM = `You are a browser navigation agent. Only perform: GOTO|<url>, CLICK|<selector>, TYPE|<selector>|<text>, SCROLL|down or SCROLL|up. When the page is ready or the task is done, reply DONE|<summary>. One line only, no explanations.`;

async function getInteractiveElements(page: { evaluate: (fn: () => PageElement[]) => Promise<PageElement[]> }): Promise<PageElement[]> {
  return page.evaluate(() => {
    const sel = "a, button, [role=button], [role=link], input:not([type=hidden]), textarea, [contenteditable=true], [onclick]";
    const nodes = document.querySelectorAll(sel);
    const result: PageElement[] = [];
    nodes.forEach((el, i) => {
      (el as HTMLElement).setAttribute("data-automation-index", String(i));
      const tag = el.tagName.toLowerCase();
      const text = (el.textContent || "").trim().slice(0, 100).replace(/\s+/g, " ");
      const href = (el as HTMLAnchorElement).href || undefined;
      const placeholder = (el as HTMLInputElement).placeholder || undefined;
      const role = el.getAttribute("role") || undefined;
      const id = el.id;
      const testId = el.getAttribute("data-testid");
      const selector = id ? `#${id}` : testId ? `[data-testid="${testId}"]` : `[data-automation-index="${i}"]`;
      result.push({ index: i, tag, text, href, placeholder, role, selector });
    });
    return result;
  });
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function getScreenshotBase64(page: any): Promise<string> {
  const buf = await page.screenshot({ encoding: 'base64', type: 'png' });
  return typeof buf === 'string' ? buf : Buffer.from(buf).toString('base64');
}

function resolveSelector(selectorOrIndex: string, elements: PageElement[]): string {
  const s = selectorOrIndex.trim();
  const n = parseInt(s, 10);
  if (!Number.isNaN(n) && n >= 0 && elements[n]) return elements[n].selector;
  return s;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function executeAction(page: any, action: string, elements: PageElement[]): Promise<void> {
  const parts = action.split('|').map((p) => p.trim());
  const cmd = (parts[0] || '').toUpperCase();

  if (cmd === 'CLICK' && parts[1]) {
    const sel = resolveSelector(parts[1], elements);
    try {
      await page.click(sel, { timeout: 8000 });
    } catch {
      await page.evaluate((s: string) => {
        const el = document.querySelector(s) as HTMLElement | null;
        if (el) el.click();
      }, sel);
    }
    return;
  }
  if (cmd === 'TYPE' && parts[1] !== undefined) {
    const sel = resolveSelector(parts[1], elements);
    const value = parts.slice(2).join('|').trim();
    await page.click(sel, { timeout: 5000 });
    await page.keyboard.down('Control');
    await page.keyboard.press('a');
    await page.keyboard.up('Control');
    await page.keyboard.type(value, { delay: 30 });
    return;
  }
  if (cmd === 'SCROLL') {
    const dir = (parts[1] || 'down').toLowerCase();
    const delta = dir === 'up' ? -400 : 400;
    await page.evaluate((code: string) => eval(code), `window.scrollBy(0, ${delta})`);
    return;
  }
  if (cmd === 'GOTO' && parts[1]) {
    const url = parts.slice(1).join('|').trim();
    await page.goto(url.startsWith('http') ? url : `https://${url}`, { waitUntil: 'domcontentloaded' as const, timeout: 30000 });
    return;
  }
}

function isValidAction(line: string): boolean {
  const u = line.toUpperCase().trim();
  return u.startsWith('CLICK|') || u.startsWith('TYPE|') || u.startsWith('SCROLL|') || u.startsWith('GOTO|') || u.startsWith('DONE|');
}

function extractActionLine(text: string): string | null {
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  for (const line of lines) {
    if (isValidAction(line)) return line;
  }
  return null;
}

/** Session + AI loop using workflow-style text actions (DONE|, CLICK|, TYPE|, GOTO|, SCROLL|). */
async function runWithSession(
  client: InstanceType<typeof Browser>,
  anthropic: Anthropic,
  userTask: string
): Promise<void> {
  console.log('Using session + workflow-style actions (screenshot + elements → Claude text → page actions).');
  let session;
  try {
    session = await client.sessions.create({
      adapter: 'playwright',
      lambdatestOptions: {
        build: 'Browser Cloud Cookbook',
        name: 'Claude Computer Use',
        platformName: 'Windows 11',
        browserName: 'Chrome',
        browserVersion: 'latest',
        'LT:Options': {
          username: process.env.LT_USERNAME,
          accessKey: process.env.LT_ACCESS_KEY,
          video: true,
          console: true,
        },
      },
    });
    const { page } = await client.playwright.connect(session);
    await page.goto('https://example.com');

    const messages: Array<{ role: 'user' | 'assistant'; content: string }> = [
      { role: 'user', content: `Task: ${userTask}\n\nOutput only one action line: CLICK|..., TYPE|...|..., SCROLL|down, GOTO|url, or DONE|summary.` },
    ];
    const maxSteps = 40;

    for (let step = 0; step < maxSteps; step++) {
      let elements: PageElement[];
      let screenshot: string;
      try {
        elements = await getInteractiveElements(page);
        screenshot = await getScreenshotBase64(page);
      } catch (err) {
        await new Promise((r) => setTimeout(r, 2000));
        elements = await getInteractiveElements(page);
        screenshot = await getScreenshotBase64(page);
      }

      const elementsJson = JSON.stringify(elements.slice(0, 80), null, 0);
      const userContent = `URL: ${page.url()}\nElements:\n${elementsJson}\n\nNext action (one line only):`;

      const response = await anthropic.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 256,
        system: NAVIGATOR_SYSTEM,
        messages: [
          ...messages,
          {
            role: 'user',
            content: [
              { type: 'text', text: userContent },
              { type: 'image', source: { type: 'base64', media_type: 'image/png' as const, data: screenshot } },
            ],
          },
        ],
      });

      const text = (response.content as Array<{ type: string; text?: string }>)
        .filter((b): b is { type: 'text'; text: string } => b.type === 'text')
        .map((b) => b.text)
        .join('')
        .trim();
      if (!text) {
        messages.push({ role: 'assistant', content: '(no response)' });
        messages.push({ role: 'user', content: 'Invalid. Reply with exactly one line: CLICK|selector or TYPE|selector|value or SCROLL|down or GOTO|url or DONE|summary.' });
        continue;
      }

      const rawFirst = text.split('\n')[0].trim();
      const line = extractActionLine(text) ?? rawFirst;
      console.log(`  [${step + 1}] ${line}`);

      if (!isValidAction(line)) {
        messages.push({ role: 'assistant', content: rawFirst });
        messages.push({ role: 'user', content: 'Invalid. Your reply must be exactly one line: CLICK|selector or TYPE|selector|value or SCROLL|down or GOTO|url or DONE|summary. No explanations.' });
        continue;
      }

      if (line.toUpperCase().startsWith('DONE|')) {
        const summary = line.slice(5).trim() || 'Task completed.';
        console.log('TASK_COMPLETED:', summary);
        return;
      }

      try {
        await executeAction(page, line, elements);
      } catch (err) {
        console.warn('  ⚠️ Action failed:', err);
        messages.push({ role: 'assistant', content: line });
        messages.push({ role: 'user', content: `Action failed: ${err}. Try a different selector or action. Reply with one line only.` });
        continue;
      }

      messages.push({ role: 'assistant', content: line });
      messages.push({ role: 'user', content: 'Done. Next action (one line only):' });
      await new Promise((r) => setTimeout(r, 600));
    }
    console.log('Max steps reached.');
  } finally {
    if (session) await client.sessions.release(session.id);
  }
}

async function main() {
  const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  const client = new Browser();
  const url = extractUrl(task);

  if (TASK_MODE === 'simple') {
    const done = await runWithSdkOnly(client, anthropic, url, task);
    if (!done) console.log('SDK-only path did not produce TASK_COMPLETED.');
    return;
  }

  if (TASK_MODE === 'full') {
    await runWithSession(client, anthropic, task);
    return;
  }

  // auto: use SDK when task is read-only
  if (isReadOnlyTask(task)) {
    const done = await runWithSdkOnly(client, anthropic, url, task);
    if (done) return;
  }
  await runWithSession(client, anthropic, task);
}

main().catch(console.error);
