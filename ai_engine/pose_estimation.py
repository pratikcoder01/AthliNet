def estimate_pose(video_url: str) -> dict:
    # Placeholder: In production, download video, run MediaPipe/TensorFlow model, extract metrics
    # Return mock insights structure consumed by the client
    return {
        "joints": [
            {"name": "left_knee", "angle": 92.3},
            {"name": "right_knee", "angle": 94.1},
        ],
        "reps": 12,
        "formScore": 0.86,
        "advice": [
            "Keep your back straight",
            "Drive knees outward on descent"
        ]
    }

