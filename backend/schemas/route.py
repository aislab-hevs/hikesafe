from datetime import datetime
from typing import Optional

from pydantic import BaseModel, field_validator

from models import Route
from schemas.pod import PodSchemaOut


def build_int_limiter(max_value):
    def int_limiter(value: int) -> int:
        assert max_value >= value >= 0, f'Value must be between 0 and {max_value}'
        return value

    return int_limiter


max_2_limiter = build_int_limiter(2)
max_4_limiter = build_int_limiter(4)
max_5_limiter = build_int_limiter(5)


def empty_string_validator(value: str) -> str:
    assert value != '', 'Value cannot be empty'
    return value


class Coordinate(BaseModel):
    lat: float
    lng: float


class RouteFeatures(BaseModel):
    has_ladders: bool
    has_bridges: bool
    has_stairs: bool
    is_vertigo: bool


class RouteSchemaBase(BaseModel):
    name: str
    description: str

    type: int

    technical_level: int
    risk_level: int
    physical_level: int
    irregular_level: int
    instability_level: int
    slipperiness_level: int
    obstacle_height_level: int
    longitudinal_gradient_level: int
    width_level: int
    height_gain: int
    height_loss: int

    duration: int
    distance: int

    _name_validator = field_validator('name')(empty_string_validator)

    _type_validator = field_validator('type')(max_2_limiter)
    _technical_level_validator = field_validator('technical_level')(max_5_limiter)
    _risk_level_validator = field_validator('risk_level')(max_5_limiter)
    _physical_level_validator = field_validator('physical_level')(max_5_limiter)
    _irregular_level_validator = field_validator('irregular_level')(max_4_limiter)
    _instability_level_validator = field_validator('instability_level')(max_4_limiter)
    _slipperiness_level_validator = field_validator('slipperiness_level')(max_4_limiter)
    _obstacle_height_level_validator = field_validator('obstacle_height_level')(max_5_limiter)
    _longitudinal_gradient_level_validator = field_validator('longitudinal_gradient_level')(max_5_limiter)
    _width_level_validator = field_validator('width_level')(max_5_limiter)


class RouteSchemaIn(RouteSchemaBase):
    features: RouteFeatures
    data: list[Coordinate]

    def to_db_model(self):
        route = Route()

        for key in self.model_fields.keys():
            if key == 'features':
                for feature_key in self.features.model_fields.keys():
                    setattr(route, feature_key, getattr(self.features, feature_key))
            elif key == 'data':
                coords = []
                for coord in self.data:
                    coords.append(f'{coord.lat} {coord.lng}')
                route.points = f'LINESTRING({', '.join(coords)})'
            else:
                setattr(route, key, getattr(self, key))

        return route


class RouteSchemaOut(RouteSchemaBase):
    id: int
    has_ladders: bool
    has_bridges: bool
    has_stairs: bool
    is_vertigo: bool

    points: Optional[list[Coordinate]] = None
    start: Optional[Coordinate] = None
    pods: Optional[list[PodSchemaOut]] = None


class SavedRouteSchema(RouteSchemaOut):
    date: datetime
