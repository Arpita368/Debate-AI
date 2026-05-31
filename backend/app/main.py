from fastapi import FastAPI, WebSocket
from fastapi.middleware.cors import CORSMiddleware

from app.websocket import websocket_endpoint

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