# CrewAI agent on Browser Cloud

Give a [CrewAI](https://docs.crewai.com/) agent a real Chrome browser in the cloud. The example wraps Playwright's `connect_over_cdp` in a CrewAI custom tool, then asks one agent to check that a page of your own app shows the text you expect.

Each run is recorded on your [Web Automation Dashboard](https://automation.lambdatest.com/logs/) with video, console and network logs.

## You need

- Python 3.10 to 3.13
- A TestMu AI account. Your username and access key are under **Settings > Account Settings**.
- An OpenAI API key, or another model provider [set up in CrewAI](https://docs.crewai.com/en/concepts/llms)

## Run

```bash
python3 -m venv .venv
source .venv/bin/activate      # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env           # then fill in your keys
python main.py
```

With the default settings, the agent opens `https://example.com` and says whether "Example Domain" is shown. On the dashboard, look for the build **CrewAI** and the session **crewai-read-page**.

You don't need `playwright install`: the browser runs in the cloud.

## Check your own app

Set these in `.env`:

| Variable | What it does |
|---|---|
| `APP_URL` | The page to open, such as your staging confirmation page |
| `EXPECTED_TEXT` | The text that page should show |
| `LT_TUNNEL_NAME` | Optional. The name of a running TestMu AI Tunnel, to reach `localhost` or a private staging site |

To start a tunnel, see [Test locally hosted pages](https://www.testmuai.com/support/docs/testing-locally-hosted-pages/).

## How it works

- `testmu_cdp_url()` builds the connection URL. The browser, platform, session name and your credentials go in its `capabilities` parameter.
- `@tool("Read page")` turns `read_page` into a CrewAI tool. The agent reads the docstring to decide when to use it.
- `read_page` opens a session, returns the page title and visible text, and always closes the connection.

The connection URL contains your access key. Don't print it, log it or commit it.

## Troubleshooting

| What you see | What to do |
|---|---|
| `401 Unauthorized` | Check `LT_USERNAME` and `LT_ACCESS_KEY` in `.env`. |
| It can't connect, with no 401 | Allow outbound WebSocket traffic to `cdp.lambdatest.com` on port 443. |
| An error about the Sync API inside an asyncio loop | Run `main.py` as a script, not in a notebook. |
| A local or staging page doesn't load | Start a tunnel and set `LT_TUNNEL_NAME`. |

## More

- [Browser Cloud](https://www.testmuai.com/browser-cloud/)
- [Run Browser Use agents on Browser Cloud](https://www.testmuai.com/support/docs/browser-cloud-browser-use/)
- [How to test CrewAI agents, crews and tasks](https://www.testmuai.com/learning-hub/crewai-testing/)
