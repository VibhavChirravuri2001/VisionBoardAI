from fastapi import FastAPI
from pydantic import BaseModel
import os
import random

app = FastAPI(title="VisionBoard.ai API")

class GenRequest(BaseModel):
    prompt: str

@app.post("/api/generate")
def generate(req: GenRequest):
    # Mock mode: return placeholder images that match layout
    # To enable OpenAI generation, replace with actual API calls and set OPENAI_API_KEY
    pics = [f"https://picsum.photos/seed/{random.randint(0,99999)}/512/512" for _ in range(9)]
    return {"images": pics}

@app.get("/api/health")
def health():
    return {"ok": True}
