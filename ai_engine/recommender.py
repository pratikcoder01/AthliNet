def recommend_plan(profile: dict) -> dict:
    sport = ",".join(profile.get("sports", ["general"]))
    level = profile.get("level", "beginner")
    return {
        "title": f"{level.title()} {sport} Program",
        "days": [
            {"day": 1, "workout": ["Warm-up", "Mobility", "Intervals"]},
            {"day": 2, "workout": ["Strength", "Core", "Cooldown"]},
            {"day": 3, "workout": ["Recovery", "Breathing"]},
        ],
        "notes": "Personalized by AthliNet AI"
    }

