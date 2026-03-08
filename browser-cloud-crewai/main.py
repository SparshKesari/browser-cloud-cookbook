"""
CrewAI multi-agent example with Browser Cloud.
Use a custom tool that calls TestMu AI scrape (e.g. via Node subprocess or API).
This stub shows the structure; wire your BrowserCloudScrapeTool to your scrape endpoint.
"""
import os
from dotenv import load_dotenv

load_dotenv()

def scrape_url(url: str) -> str:
    """Placeholder: call @testmuai/browser-cloud scrape (e.g. via subprocess or API)."""
    # In production: subprocess.run(["node", "scrape.js", url]) or HTTP to a small service
    return f"(Scrape of {url} would go here. Set up Node scrape script or API.)"

def main() -> None:
    if not os.getenv("OPENAI_API_KEY"):
        print("Set OPENAI_API_KEY for CrewAI. LT_USERNAME/LT_ACCESS_KEY for scrape.")
        return
    result = scrape_url("https://example.com")
    print(result)

if __name__ == "__main__":
    main()
