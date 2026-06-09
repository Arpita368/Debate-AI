from faster_whisper import WhisperModel

print("Loading Whisper model...")

model = WhisperModel(
    "base",      # faster than small
    device="cpu",
    compute_type="int8"
)

print("Whisper model loaded!")


async def transcribe_audio(audio_path: str):

    try:
        segments, info = model.transcribe(
            audio_path,
            language="en",
            beam_size=1,      # faster
            vad_filter=False  # lower latency
        )

        transcript = " ".join(
            segment.text.strip()
            for segment in segments
        )

        return transcript

    except Exception as e:
        print("Whisper Error:", e)
        return ""