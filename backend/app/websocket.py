from fastapi import WebSocket, WebSocketDisconnect

from app.whisper_stream import transcribe_audio


async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()

    print("Client connected")

    try:
        while True:
            audio_data = await websocket.receive_bytes()

            print(
                f"Received {len(audio_data)} bytes"
            )

            transcript = await transcribe_audio(
                audio_data
            )

            print("RESULT =", transcript)

            await websocket.send_json({
                "transcript": transcript
            })

    except WebSocketDisconnect:
        print("Client disconnected")

    except Exception as e:
        print("Connection Error:", e)

        try:
            await websocket.close()
        except:
            pass