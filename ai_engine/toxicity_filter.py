def score_toxicity(text: str) -> float:
    # Placeholder simple heuristic
    bad_words = {"hate", "stupid", "idiot"}
    tokens = set(text.lower().split())
    return float(len(tokens & bad_words)) / max(1.0, len(tokens))

