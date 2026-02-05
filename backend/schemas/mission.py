from datetime import date
from enum import StrEnum
from typing import Optional

from pydantic import BaseModel, conlist, constr

from schemas.pod import PodSchemaOut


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
    coordinates: list[conlist(float, min_length=2, max_length=2)]


class MissionSchemaIn(BaseModel):
    name: str = constr(max_length=50)
    owner_id: Optional[int] = None
    user_id: int
    reference: bool
    due_date: date
    segments: list[SegmentSchema]
    status: Optional[MissionStatus] = MissionStatus.TO_DO


class MissionSchemaOut(BaseModel):
    id: int
    creator_id: int
    user_id: int
    name: str
    reference: bool
    due_date: date
    status: str

    segments: Optional[list[SegmentSchema]] = None
    pods: Optional[list[PodSchemaOut]] = None
