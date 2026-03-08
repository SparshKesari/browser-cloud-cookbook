"""
Agno agent with Browser Cloud.
Connect Agno to a TestMu AI session via CDP or a Node bridge that creates a session
and returns page/scrape capabilities.
"""
import os
from dotenv import load_dotenv

load_dotenv()

def main() -> None:
    if not os.getenv("OPENAI_API_KEY"):
        print("Set OPENAI_API_KEY. Use a Node helper to create Browser Cloud session and pass CDP/scrape to Agno.")
        return
    print("Agno + Browser Cloud: create session via Node, expose CDP or tools to Agno agent.")

if __name__ == "__main__":
    main()
