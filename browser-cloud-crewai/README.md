# CrewAI Agent with Browser Cloud

CrewAI multi-agent setup with a custom tool that uses TestMu AI's scrape capability for web research. Researcher agent scrapes; Writer agent summarises. Configure the tool to call Browser Cloud scrape (e.g. via REST or a small Node helper).

## Run

```bash
cp .env.example .env
pip install -r requirements.txt
python main.py
```

This example provides a minimal CrewAI structure. Wire your tool to `@testmuai/browser-cloud` scrape (e.g. via a subprocess calling a small Node script or a shared API).
