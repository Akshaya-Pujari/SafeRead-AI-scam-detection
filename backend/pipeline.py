from layer1_heuristic import scan
from layer2_tone import analyze_tone
from layer3_explain import generate_explanation

def run_pipeline(message: str) -> dict:
    """
    Master pipeline function.
    Chains all three layers in sequence and returns the final result.

    Layer 1 → fast, free, no API call
    Layer 2 → one API call, tactics only
    Layer 3 → one API call, full explanation using context from Layers 1 & 2

    Input:  raw message string from the user
    Output: final dict ready to send as a JSON API response
    """

    # Layer 1: Heuristic scan (instant, no API)
    print("[Layer 1] Running heuristic scan...")
    heuristic_flags = scan(message)
    print(f"[Layer 1] Done. {heuristic_flags['flag_count']} flags found.")

    # Layer 2: Tone analysis (one API call)
    print("[Layer 2] Analyzing tone and tactics...")
    tone_result = analyze_tone(message)
    print(f"[Layer 2] Done. Tactics: {tone_result.get('tactics')}")

    # Layer 3: Explanation engine (one API call, uses L1 + L2 as context)
    print("[Layer 3] Generating explanation...")
    final_result = generate_explanation(message, heuristic_flags, tone_result)
    print(f"[Layer 3] Done. Risk score: {final_result.get('risk_score')}")

    # Attach the raw flags to the response too — useful for debugging
    # and for showing the "pipeline breakdown" in the video
    final_result["heuristic_flags"] = heuristic_flags

    return final_result


# --- Quick test when you run this file directly ---
if __name__ == "__main__":
    import json

    scam_message = """
    URGENT NOTICE: Your Social Security Number has been suspended due to suspicious activity.
    You must call 1-800-555-9876 immediately to reactivate it.
    Failure to respond within 24 hours will result in your arrest.
    This is your FINAL WARNING.
    """

    print("=" * 50)
    print("Running SafeRead pipeline...")
    print("=" * 50)
    result = run_pipeline(scam_message)
    print("\n--- FINAL OUTPUT ---")
    print(json.dumps(result, indent=2))