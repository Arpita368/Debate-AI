from pydantic import BaseModel
from typing import List


class DebateAnalysis(BaseModel):

    intent: str

    speaker_claim: str

    opponent_claim: str

    topic: str

    speaker_stance: str

    fact_check_required: bool

    key_entities: List[str]

    emotional_tone: str

    debate_type: str