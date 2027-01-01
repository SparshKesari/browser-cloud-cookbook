"""
Run a CrewAI agent's browser tool on TestMu AI Browser Cloud.

The agent gets one custom tool, read_page. Each call opens a cloud Chrome session
over CDP, loads a page of your own app and returns its title and visible text.
"""
import json
import os
import sys
from urllib.parse import quote

from crewai import Agent, Crew, Task
from crewai.tools import tool
from dotenv import load_dotenv
from playwright.sync_api import sync_playwright

load_dotenv()

APP_URL = os.getenv("APP_URL") or "https://example.com"
EXPECTED_TEXT = os.getenv("EXPECTED_TEXT") or "Example Domain"


def testmu_cdp_url(name: str) -> str:
    """Return a CDP URL that starts a Browser Cloud session. It contains your access key: never log it."""
    capabilities = {
        "browserName": "Chrome",
        "browserVersion": "latest",
        "LT:Options": {
            "platform": "Windows 11",
            "build": "CrewAI",
            "name": name,
            "username": os.environ["LT_USERNAME"],
            "accessKey": os.environ["LT_ACCESS_KEY"],
            "network": True,
            "console": True,
        },
    }
    tunnel_name = os.getenv("LT_TUNNEL_NAME")
    if tunnel_name:
        capabilities["LT:Options"].update({"tunnel": True, "tunnelName": tunnel_name})
    return "wss://cdp.lambdatest.com/puppeteer?capabilities=" + quote(json.dumps(capabilities), safe="")


@tool("Read page")
def read_page(url: str) -> str:
    """Open a URL in a cloud Chrome browser and return the page title and visible text."""
    with sync_playwright() as p:
        browser = p.chromium.connect_over_cdp(testmu_cdp_url("crewai-read-page"))
        try:
            page = browser.contexts[0].new_page()
            page.goto(url)
            return f"{page.title()}\n{page.inner_text('body')[:2000]}"
        finally:
            browser.close()


def main() -> None:
    missing = [key for key in ("LT_USERNAME", "LT_ACCESS_KEY") if not os.getenv(key)]
    if missing:
        sys.exit(f"Set {' and '.join(missing)} in .env. See .env.example.")

    checker = Agent(
        role="Site checker",
        goal="Confirm our own web page shows the expected message",
        backstory="You review the team's own app pages before a release.",
        tools=[read_page],
    )
    check = Task(
        description=f"Open {APP_URL} and say whether the text '{EXPECTED_TEXT}' is shown.",
        expected_output="Yes or no, plus the matching text you saw.",
        agent=checker,
    )
    print(Crew(agents=[checker], tasks=[check]).kickoff())


if __name__ == "__main__":
    main()
