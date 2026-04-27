import requests
import os
import json
import re
from dotenv import load_dotenv

load_dotenv()

def generate_explanation(message: str, heuristic_flags: dict, tone_tactics: dict) -> dict:
    """
    Layer 3: Explanation Engine
    Takes the original message + Layer 1 flags + Layer 2 tactics as context.
    Makes one API call to Groq to generate the final user-facing output.

    Returns a dict with:
    - risk_score: integer 0-100
    - risk_level: "SAFE", "SUSPICIOUS", or "DANGEROUS"
    - tactics_found: list of tactic labels from Layer 2
    - explanation: plain English, Grade 6 reading level
    - recommended_action: one clear sentence telling the user what to do
    """

    context_summary = f"""
Layer 1 Heuristic Scan Results:
- Suspicious links found: {flags_list(heuristic_flags["suspicious_links"])}
- Urgency keywords found: {flags_list(heuristic_flags["urgency_keywords"])}
- Spoofed domain names: {flags_list(heuristic_flags["spoofed_domains"])}
- Phone numbers present: {flags_list(heuristic_flags["phone_numbers"])}
- ALL CAPS phrases: {flags_list(heuristic_flags["all_caps_phrases"])}
- Total red flags: {heuristic_flags["flag_count"]}

Layer 2 Tone Analysis Results:
- Manipulation tactics detected: {', '.join(tone_tactics.get('tactics', ['NONE']))}
- Reasoning: {tone_tactics.get('reasoning', 'N/A')}
"""

    prompt = f"""You are SafeRead, a digital safety assistant that helps immigrants and non-native English speakers understand if a message is a scam.

You have already run two analysis layers on the message below. Use their results as context.

{context_summary}

Original message:
\"\"\"{message}\"\"\"

Your job is to produce a final safety assessment. Follow these rules strictly:
1. Write the explanation at a Grade 6 reading level. Use short sentences. Use simple words. Do not use technical jargon.
2. The explanation should be 2-3 sentences maximum.
3. The recommended_action must be one clear, direct sentence a non-native English speaker can act on immediately.
4. risk_score must be an integer from 0 to 100. Use these as guidelines:
   - 0-30: SAFE (looks legitimate)
   - 31-65: SUSPICIOUS (could be a scam, be careful)
   - 66-100: DANGEROUS (very likely a scam)
   Important nuance: Real bank transaction alerts that mention calling "the number on your card" or "the number on the back of your card" are legitimate. Do not flag these as FEAR. Only flag FEAR if the message threatens arrest, account deletion, or legal consequences.
5. Return ONLY a valid JSON object. No explanation outside the JSON. No markdown. No extra text.

Return this exact JSON structure:
{{
  "risk_score": <integer 0-100>,
  "risk_level": "<SAFE|SUSPICIOUS|DANGEROUS>",
  "tactics_found": <list of tactic labels from Layer 2>,
  "explanation": "<2-3 sentences, Grade 6 level>",
  "recommended_action": "<one clear sentence>"
}}"""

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
            "risk_score": 50,
            "risk_level": "SUSPICIOUS",
            "tactics_found": tone_tactics.get("tactics", ["UNKNOWN"]),
            "explanation": "We could not fully analyze this message. It may contain scam-like patterns. Be careful.",
            "recommended_action": "Do not click any links. Do not call any phone numbers. Ask someone you trust to review this message.",
            "raw_response": raw_text
        }

    return result


def flags_list(items: list) -> str:
    """Helper — formats a list nicely for the prompt. Returns 'None' if empty."""
    return ', '.join(items) if items else 'None'


# --- Quick test when you run this file directly ---
if __name__ == "__main__":
    mock_flags = {
        "suspicious_links": ["http://192.168.1.1/chase-login"],
        "urgency_keywords": ["immediately", "within 24 hours"],
        "spoofed_domains": [],
        "phone_numbers": [],
        "all_caps_phrases": ["DO NOT IGNORE"],
        "flag_count": 4
    }
    mock_tactics = {
        "tactics": ["FEAR", "FALSE_URGENCY", "AUTHORITY_IMPERSONATION"],
        "reasoning": "The message threatens account closure and impersonates a bank."
    }
    test_message = """
    URGENT: Your Chase bank account has been suspended. 
    Verify your identity immediately at http://192.168.1.1/chase-login
    or your account will be permanently closed within 24 hours.
    DO NOT IGNORE THIS NOTICE.
    """
    result = generate_explanation(test_message, mock_flags, mock_tactics)
    print(json.dumps(result, indent=2))