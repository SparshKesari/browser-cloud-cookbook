# Visual Regression Testing

Capture screenshots with `client.screenshot()`, compare to baseline with `pixelmatch` and `pngjs`. Output diff images for changed pixels. CI-ready.

## Key API

- `client.screenshot({ url, fullPage, format })`

## Run

```bash
cp .env.example .env
npm install
npm start
```

First run creates baseline; subsequent runs compare and write diff images.
