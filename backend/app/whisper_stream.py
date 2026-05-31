import os
import tempfile

from faster_whisper import WhisperModel

print("Loading Whisper model...")

model = WhisperModel(
    "small",
    device="cpu",      # use "cuda" if you have NVIDIA GPU
    compute_type="int8"
)

print("Whisper model loaded!")


async def transcribe_audio(audio_bytes: bytes):

    temp_path = None

    try:
        # Browser sends WebM audio
        with tempfile.NamedTemporaryFile(
            delete=False,
            suffix=".webm"
        ) as temp_file:

            temp_file.write(audio_bytes)
            temp_path = temp_file.name

        print(f"Saved audio: {temp_path}")

        segments, info = model.transcribe(
            temp_path,
	    language="en",
            beam_size=5,
            vad_filter=True
        )

        transcript = ""

        for segment in segments:
            transcript += segment.text + " "

        transcript = transcript.strip()

        print("Transcript:", transcript)

        return transcript

    except Exception as e:
        print("Whisper Error:", e)
        return ""

    finally:
        if temp_path and os.path.exists(temp_path):
            os.remove(temp_path)