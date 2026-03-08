# Agno Agent with Browser Cloud

Agno Agent connected to a TestMu AI browser session. Tool-use pattern: agent decides when to browse vs reason. Use CDP or a Node bridge to connect Agno to a Browser Cloud session.

## Run

```bash
cp .env.example .env
pip install -r requirements.txt
python main.py
```

This example provides a stub. Connect Agno to Browser Cloud via a Node script that creates a session and exposes the page (e.g. CDP URL or scrape API).
