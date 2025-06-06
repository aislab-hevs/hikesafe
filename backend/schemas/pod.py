from datetime import datetime
from enum import StrEnum
from typing import Optional

from pydantic import BaseModel, Field, conlist

from models import Language


class PodStatus(StrEnum):
    VALIDATED = "VALIDATED"
    PENDING = "PENDING"
    REQUESTED_CHANGES = "REQUESTED_CHANGES"
    REJECTED = "REJECTED"


class Point(BaseModel):
    lat: float
    lng: float


class PodSchemaIn(BaseModel):
    type_id: int = Field(ge=1, le=12)
    description: Optional[str] = Field(default="", max_length=250)
    date: datetime

    technical_level: int = Field(ge=1, le=5)
    risk_level: int = Field(ge=1, le=5)
    irregular_level: int = Field(ge=1, le=4)
    instability_level: int = Field(ge=1, le=4)
    slipperiness_level: int = Field(ge=1, le=4)
    obstacle_height_level: int = Field(ge=1, le=5)
    longitudinal_gradient_level: int = Field(ge=1, le=5)
    longitudinal_gradient_danger_level: int = Field(ge=1, le=5)
    width_level: int = Field(ge=1, le=5)
    downstream_slope_gradient: int = Field(ge=1, le=5)
    downstream_slope_length: int = Field(ge=1, le=6)

    has_ladders: Optional[bool] = False
    has_bridges: Optional[bool] = False
    has_stairs: Optional[bool] = False
    is_vertigo: Optional[bool] = False
    is_narrow: Optional[bool] = False
    has_steep_transversal_incline: Optional[bool] = False
    has_hand_help: Optional[bool] = False
    is_forest_path: Optional[bool] = False
    is_ridge: Optional[bool] = False
    has_upstream_obstacle: Optional[bool] = False
    is_slope_towards_fall: Optional[bool] = False
    is_poorly_marked: Optional[bool] = False
    has_special_impact_situation: Optional[bool] = False
    probable_impact: Optional[bool] = False
    has_safety_guardrail: Optional[bool] = False
    has_ropes: Optional[bool] = False
    has_icy_passage: Optional[bool] = False
    has_stream: Optional[bool] = False

    location: list[float] = conlist(float, min_length=2, max_length=2)

    language: Language
    mission_id: int


class PodSchemaOut(PodSchemaIn):
    id: int
    type_id: Optional[int]

    modification_date: Optional[datetime]

    user_id: Optional[int]
    mission_id: Optional[int]

    location: Point
    images: list[int]
    is_deleted: bool
    status: PodStatus
