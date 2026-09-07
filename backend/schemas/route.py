from datetime import datetime
from typing import Optional, Callable

from pydantic import BaseModel, field_validator

from models import Route
from schemas.pod import PodSchemaOut


def build_int_limiter(min_value: int, max_value: int) -> Callable[[int], int]:
    def int_limiter(value: int) -> int:
        assert max_value >= value >= min_value, f'Value must be between {min_value} and {max_value}'
        return value

    return int_limiter


limiter_0_to_2 = build_int_limiter(0, 2)
limiter_0_to_4 = build_int_limiter(0, 4)
limiter_0_to_5 = build_int_limiter(0, 5)
limiter_1_to_5 = build_int_limiter(1, 5)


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


class RatingIn(BaseModel):
    rating: int
    comment: str | None

    _rating_validator = field_validator('rating')(limiter_1_to_5)


class RatingOut(RatingIn):
    id: int
    date: datetime
    user: str
    user_id: int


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

    _type_validator = field_validator('type')(limiter_0_to_2)
    _technical_level_validator = field_validator('technical_level')(limiter_0_to_5)
    _risk_level_validator = field_validator('risk_level')(limiter_0_to_5)
    _physical_level_validator = field_validator('physical_level')(limiter_0_to_5)
    _irregular_level_validator = field_validator('irregular_level')(limiter_0_to_4)
    _instability_level_validator = field_validator('instability_level')(limiter_0_to_4)
    _slipperiness_level_validator = field_validator('slipperiness_level')(limiter_0_to_4)
    _obstacle_height_level_validator = field_validator('obstacle_height_level')(limiter_0_to_5)
    _longitudinal_gradient_level_validator = field_validator('longitudinal_gradient_level')(limiter_0_to_5)
    _width_level_validator = field_validator('width_level')(limiter_0_to_5)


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

    rating: float | None
    number_of_ratings: int
    ratings: Optional[list[RatingOut]] = None

    points: Optional[list[Coordinate]] = None
    start: Optional[Coordinate] = None
    pods: Optional[list[PodSchemaOut]] = None


class SavedRouteSchema(BaseModel):
    date: datetime
    route: RouteSchemaOut
