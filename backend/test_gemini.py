import requests
import os
from dotenv import load_dotenv

load_dotenv()

response = requests.post(
    url="https://openrouter.ai/api/v1/chat/completions",
    headers={
        "Authorization": f"Bearer {os.getenv('OPENROUTER_API_KEY')}",
        "Content-Type": "application/json"
    },
    json={
        "model": "google/gemma-3-27b-it:free",
        "messages": [
            {"role": "user", "content": "Say hello and tell me you are ready to help detect scams."}
        ]
    }
)

print(response.status_code)
print(response.json())
