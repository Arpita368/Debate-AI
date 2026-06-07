import json


def parse_response(text: str):

    text = text.strip()

    text = text.replace("```json", "")
    text = text.replace("```", "")

    try:
        return json.loads(text)

    except Exception as e:

        print("JSON Parse Error:", e)

        return {
	    "intent": "unknown",
            "speaker_claim": "",
            "opponent_claim": "",
            "topic": "",
            "speaker_stance": "neutral",
            "fact_check_required": False,
            "key_entities": [],
            "emotional_tone": "neutral",
            "debate_type": "factual"
        }