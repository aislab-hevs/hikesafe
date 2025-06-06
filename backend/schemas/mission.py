from datetime import date
from enum import StrEnum
from typing import List, Optional

from pydantic import BaseModel, conlist, constr


class MissionStatus(StrEnum):
    TO_DO = "TO_DO"
    STARTED = "STARTED"
    STOPPED = "STOPPED"
    TO_VALIDATE = "TO_VALIDATE"
    VALIDATED = "VALIDATED"
    TRAINING = "TRAINING"
    EXAM = "EXAM"


class SegmentSchema(BaseModel):
    id: int
    coordinates: List[conlist(float, min_length=2, max_length=2)]


class MissionSchema(BaseModel):
    name: str = constr(max_length=50)
    owner_id: Optional[int] = None
    user_id: int
    reference: bool
    due_date: date
    segments: List[SegmentSchema]
    status: Optional[MissionStatus] = MissionStatus.TO_DO
