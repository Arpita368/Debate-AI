from fastapi import FastAPI, WebSocket
from fastapi.middleware.cors import CORSMiddleware

from app.websocket import websocket_endpoint
from app.claims.detector import (
    analyze_claim
)
from app.claims.schemas import DebateAnalysis

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def home():

    return {
        "message": "Debate AI Backend Running"
    }


@app.websocket("/ws/audio")
async def audio_websocket(
    websocket: WebSocket
):
    await websocket_endpoint(websocket)



@app.post("/analyze")
async def analyze(payload: dict):

    result = await analyze_claim(
        payload["text"]
    )

    validated = DebateAnalysis(
        **result
    )

    return validated