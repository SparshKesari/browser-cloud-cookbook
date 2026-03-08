import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';
import { Browser } from '@testmuai/browser-cloud';

const BASE = 'https://example.com';
const BASELINE_DIR = path.join(process.cwd(), 'baseline');
const DIFF_DIR = path.join(process.cwd(), 'diffs');

async function main() {
  const client = new Browser();
  const screenshot = await client.screenshot({
    url: BASE,
    fullPage: false,
    format: 'png',
  });
  if (!screenshot.data) {
    console.log('No screenshot data.');
    return;
  }

  const current = PNG.sync.read(screenshot.data);
  const baselinePath = path.join(BASELINE_DIR, 'example-com.png');

  if (!fs.existsSync(baselinePath)) {
    fs.mkdirSync(BASELINE_DIR, { recursive: true });
    fs.writeFileSync(baselinePath, screenshot.data);
    console.log('Baseline saved to', baselinePath);
    return;
  }

  const baseline = PNG.sync.read(fs.readFileSync(baselinePath));
  const diff = new PNG({ width: baseline.width, height: baseline.height });
  const numDiff = pixelmatch(
    baseline.data,
    current.data,
    diff.data,
    baseline.width,
    baseline.height,
    { threshold: 0.1 }
  );
  const pct = ((numDiff / (baseline.width * baseline.height)) * 100).toFixed(2);
  console.log(`${BASE}: ${numDiff} pixels changed (${pct}%)`);

  if (numDiff > 0) {
    fs.mkdirSync(DIFF_DIR, { recursive: true });
    const diffPath = path.join(DIFF_DIR, 'example-com-diff.png');
    fs.writeFileSync(diffPath, PNG.sync.write(diff));
    console.log('Diff saved to', diffPath);
  }
}

main().catch(console.error);
