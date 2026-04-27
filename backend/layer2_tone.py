import requests
import os
import json
import re
from dotenv import load_dotenv

load_dotenv()

def analyze_tone(message: str) -> dict:
    """
    Layer 2: AI Tone Analyzer
    Makes one focused API call to Groq.
    Only asks: what manipulation tactics are present?
    Returns a dict with a list of tactic labels and a short reasoning string.

    Allowed tactic labels:
    - FEAR               → threatens negative consequences
    - FALSE_URGENCY      → artificial time pressure
    - AUTHORITY_IMPERSONATION → pretends to be a trusted institution
    - REWARD_BAIT        → promises prize, refund, or unexpected benefit
    - NONE               → no manipulation tactics detected
    """

    prompt = f"""You are a scam detection classifier. Your only job is to identify psychological manipulation tactics in the message below.

Choose ONLY from these labels:
- FEAR
- FALSE_URGENCY
- AUTHORITY_IMPERSONATION
- REWARD_BAIT
- NONE

Rules:
- Return ONLY a valid JSON object. No explanation, no extra text, no markdown.
- The JSON must have exactly two keys: "tactics" (a list of labels) and "reasoning" (one sentence max).
- If no tactics are present, return {{"tactics": ["NONE"], "reasoning": "No manipulation tactics detected."}}

Message to analyze:
\"\"\"{message}\"\"\"

Return JSON only:"""

    response = requests.post(
        url="https://api.groq.com/openai/v1/chat/completions",
        headers={
            "Authorization": f"Bearer {os.getenv('GROQ_API_KEY')}",
            "Content-Type": "application/json"
        },
        json={
            "model": "llama-3.3-70b-versatile",
            "messages": [
                {"role": "user", "content": prompt}
            ]
        }
    )

    raw_text = response.json()["choices"][0]["message"]["content"].strip()

    # Strip markdown code fences if the model adds them
    if raw_text.startswith("```"):
        raw_text = re.sub(r"```(?:json)?", "", raw_text).replace("```", "").strip()

    try:
        result = json.loads(raw_text)
    except json.JSONDecodeError:
        result = {
            "tactics": ["UNKNOWN"],
            "reasoning": "Could not parse model response.",
            "raw_response": raw_text
        }

    return result


# --- Quick test when you run this file directly ---
if __name__ == "__main__":
    test_message = """
    URGENT: Your Chase bank account has been suspended. 
    Verify your identity immediately at http://192.168.1.1/chase-login
    or your account will be permanently closed within 24 hours.
    """
    result = analyze_tone(test_message)
    print(json.dumps(result, indent=2))