from fastapi import WebSocket, WebSocketDisconnect

from app.whisper_stream import transcribe_audio

import asyncio
import tempfile
import os


async def websocket_endpoint(websocket: WebSocket):

    await websocket.accept()

    print("Client connected")

    try:

        while True:

            audio_data = await websocket.receive_bytes()

            temp_path = None

            try:

                with tempfile.NamedTemporaryFile(
                    delete=False,
                    suffix=".webm"
                ) as temp_file:

                    temp_file.write(audio_data)
                    temp_path = temp_file.name

                transcript = await asyncio.to_thread(
                    lambda: asyncio.run(
                        transcribe_audio(temp_path)
                    )
                )

                await websocket.send_json({
                    "transcript": transcript
                })

            finally:

                if temp_path and os.path.exists(temp_path):
                    os.remove(temp_path)

    except WebSocketDisconnect:

        print("Client disconnected")

    except Exception as e:

        print("Connection Error:", e)

        try:
            await websocket.close()
        except:
            pass