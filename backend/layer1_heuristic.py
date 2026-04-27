import re

def scan(message: str) -> dict:
    """
    Layer 1: Heuristic Pre-Scanner
    Pure Python, no AI, no API calls.
    Scans the message for known scam patterns using regex.
    Returns a dictionary of flags that Layer 3 will use as context.
    """

    flags = {
        "suspicious_links": [],
        "urgency_keywords": [],
        "spoofed_domains": [],
        "phone_numbers": [],
        "all_caps_phrases": [],
        "flag_count": 0
    }

    # --- 1. SUSPICIOUS LINKS ---
    # Looks for URLs that use IP addresses instead of real domain names,
    # or domains with extra words crammed in (e.g. "paypal-secure-login.com")
    url_pattern = re.findall(
        r'https?://[^\s]+|www\.[^\s]+', message, re.IGNORECASE
    )
    for url in url_pattern:
        # Flag if URL contains an IP address (scammers avoid real domains)
        if re.search(r'\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}', url):
            flags["suspicious_links"].append(url)
        # Flag if URL has suspicious keywords in the domain
        elif re.search(r'(secure|verify|update|login|account|confirm|alert|bank|irs|uscis|paypal|amazon)-', url, re.IGNORECASE):
            flags["suspicious_links"].append(url)

    # --- 2. URGENCY KEYWORDS ---
    # Words scammers use to pressure victims into acting fast
    urgency_words = [
        "immediately", "urgent", "act now", "expires today",
        "within 24 hours", "limited time", "right away",
        "your account will be suspended", "final notice",
        "last chance", "respond now", "do not ignore",
        "failure to respond", "account locked", "suspended"
    ]
    for word in urgency_words:
        if word.lower() in message.lower():
            flags["urgency_keywords"].append(word)

    # --- 3. SPOOFED DOMAINS ---
    # Looks for real brand names used inside fake-looking domains
    # e.g. "paypal-alerts.net" or "irs.gov-refund.com"
    spoofed_targets = ["paypal", "amazon", "apple", "google", "irs", "uscis",
                       "chase", "bank of america", "wells fargo", "netflix",
                       "microsoft", "social security", "usps", "fedex", "ups"]
    for brand in spoofed_targets:
        # Brand name appears in the message AND near a suspicious domain pattern
        if re.search(rf'{brand}[^\s]*\.(net|info|org|co|io|biz)', message, re.IGNORECASE):
            flags["spoofed_domains"].append(brand)

    # --- 4. PHONE NUMBERS ---
    # Scam messages often include phone numbers to call "support"
    phone_pattern = re.findall(
        r'\b(\+?1?\s?)?(\(?\d{3}\)?[\s\-\.]?\d{3}[\s\-\.]?\d{4})\b', message
    )
    if phone_pattern:
        flags["phone_numbers"] = [match[1] for match in phone_pattern]

    # --- 5. ALL CAPS PHRASES ---
    # Scammers use ALL CAPS to create panic (e.g. "DO NOT IGNORE THIS")
    caps_pattern = re.findall(r'\b[A-Z]{4,}(?:\s+[A-Z]{4,})*\b', message)
    # Filter out common legitimate abbreviations
    ignore_caps = {"HTTP", "HTTPS", "HTML", "USPS", "IRS", "USA", "FBI", "SSN", "PIN"}
    flags["all_caps_phrases"] = [p for p in caps_pattern if p not in ignore_caps]

    # --- TOTAL FLAG COUNT ---
    # Sum up how many red flags were found across all categories
    flags["flag_count"] = (
        len(flags["suspicious_links"]) +
        len(flags["urgency_keywords"]) +
        len(flags["spoofed_domains"]) +
        len(flags["phone_numbers"]) +
        len(flags["all_caps_phrases"])
    )

    return flags


# --- Quick test when you run this file directly ---
if __name__ == "__main__":
    test_message = """
    URGENT: Your Chase bank account has been suspended. 
    Click here to verify: http://192.168.1.1/chase-login
    or call 1-800-555-1234 immediately or your account will be closed.
    DO NOT IGNORE THIS NOTICE.
    """
    result = scan(test_message)
    import json
    print(json.dumps(result, indent=2))