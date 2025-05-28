from datetime import date
from enum import IntEnum
from typing import List, Optional

from pydantic import BaseModel, conlist, constr


class MissionStatus(IntEnum):
    TO_DO = 0
    STARTED = 1
    STOPPED = 2
    TO_VALIDATE = 3
    VALIDATED = 4
    TRAINING = 5
    EXAM = 6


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
