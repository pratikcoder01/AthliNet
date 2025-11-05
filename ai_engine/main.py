import os
from fastapi import FastAPI
from pydantic import BaseModel
from dotenv import load_dotenv
from pose_estimation import estimate_pose
from recommender import recommend_plan
from toxicity_filter import score_toxicity
from voice_feedback import synthesize_feedback

load_dotenv()

app = FastAPI(title="AthliNet AI Engine")


class VideoIn(BaseModel):
    videoUrl: str


class ProfileIn(BaseModel):
    profile: dict


class TextIn(BaseModel):
    text: str


class PoseSummaryIn(BaseModel):
    poseSummary: dict


@app.get("/health")
def health():
    return {"ok": True}


@app.post("/pose/estimate")
def pose_estimate(body: VideoIn):
    result = estimate_pose(body.videoUrl)
    return {"insights": result}


@app.post("/recommend")
def recommend(body: ProfileIn):
    plan = recommend_plan(body.profile)
    return {"plan": plan}


@app.post("/moderate/toxicity")
def moderate(body: TextIn):
    score = score_toxicity(body.text)
    return {"toxicity": score}


@app.post("/voice/feedback")
def voice(body: PoseSummaryIn):
    url = synthesize_feedback(body.poseSummary)
    return {"audioUrl": url}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=int(os.getenv("PORT", 8000)))

