from pydantic import BaseModel, field_validator

from models.routes import Route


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


class RouteData(BaseModel):
    lat: float
    lng: float


class RouteFeatures(BaseModel):
    ladders: bool
    bridges: bool
    stairs: bool
    vertigo: bool


class RouteSchema(BaseModel):
    name: str
    description: str

    type: int

    technical_level: int
    risk_level: int
    physical_level: int
    max_irregularity: int
    max_instability: int
    max_slipperiness: int
    max_obstacle_size: int
    max_steepness: int
    max_width: int
    lowest_elevation: int
    highest_elevation: int

    duration: int
    distance: int

    features: RouteFeatures
    data: list[RouteData]

    _name_validator = field_validator('name')(empty_string_validator)

    _type_validator = field_validator('type')(max_2_limiter)
    _technical_level_validator = field_validator('technical_level')(max_5_limiter)
    _risk_level_validator = field_validator('risk_level')(max_5_limiter)
    _physical_level_validator = field_validator('physical_level')(max_4_limiter)
    _max_irregularity_validator = field_validator('max_irregularity')(max_4_limiter)
    _max_instability_validator = field_validator('max_instability')(max_4_limiter)
    _max_slipperiness_validator = field_validator('max_slipperiness')(max_4_limiter)
    _max_obstacle_size_validator = field_validator('max_obstacle_size')(max_5_limiter)
    _max_steepness_validator = field_validator('max_steepness')(max_5_limiter)
    _max_width_validator = field_validator('max_width')(max_5_limiter)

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
                ', '.join(coords)
                route.points = f'LINESTRING({', '.join(coords)})'
            else:
                setattr(route, key, getattr(self, key))

        return route
