import os

import google.generativeai as genai

from dotenv import load_dotenv

from app.claims.prompts import (
    CLAIM_ANALYSIS_PROMPT
)

from app.claims.parser import (
    parse_response
)

load_dotenv()

genai.configure(
    api_key=os.getenv(
        "AQ.Ab8RN6IEGcvaPKG08t6iiig1XaITcygybxMUlxtrJ1OoGhMQPg"
    )
)

model = genai.GenerativeModel(
    "gemini-2.5-flash"
)


async def analyze_claim(
    transcript: str
):

    prompt = f"""
{CLAIM_ANALYSIS_PROMPT}

Statement:

{transcript}
"""

    response = model.generate_content(
        prompt
    )

    result = response.text

    print(
        "\nGemini Raw Response:\n",
        result
    )

    return parse_response(
        result
    )