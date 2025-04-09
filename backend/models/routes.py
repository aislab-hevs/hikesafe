from geoalchemy2 import Geometry
from geoalchemy2.shape import to_shape
from sqlalchemy import Integer, String, Boolean
from sqlalchemy.orm import Mapped, mapped_column

from configuration.database import Base


class Route(Base):
    __tablename__ = 'routes'
    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    name: Mapped[str] = mapped_column(String(150), nullable=False, unique=True)
    description: Mapped[str] = mapped_column(String(500), default='', nullable=False)

    type: Mapped[int] = mapped_column(Integer, default=0, nullable=False)

    technical_level: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    risk_level: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    physical_level: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    max_irregularity: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    max_instability: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    max_slipperiness: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    max_obstacle_size: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    max_steepness: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    max_width: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    lowest_elevation: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    highest_elevation: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    duration: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    distance: Mapped[int] = mapped_column(Integer, default=0, nullable=False)

    ladders: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    bridges: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    stairs: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    vertigo: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)

    points = mapped_column(Geometry(geometry_type='LINESTRING', srid=4326), nullable=False)

    def to_json(self, include_points=False):
        points = {}
        if include_points:
            points['points'] = list(map(
                lambda coord: {'lat': coord[0], 'lng': coord[1]},
                to_shape(self.points).coords
            ))

        return {
            'id': self.id,
            'name': self.name,
            'description': self.description,
            'type': self.type,
            'technical_level': self.technical_level,
            'risk_level': self.risk_level,
            'physical_level': self.physical_level,
            'max_irregularity': self.max_irregularity,
            'max_instability': self.max_instability,
            'max_slipperiness': self.max_slipperiness,
            'max_obstacle_size': self.max_obstacle_size,
            'max_steepness': self.max_steepness,
            'max_width': self.max_width,
            'lowest_elevation': self.lowest_elevation,
            'highest_elevation': self.highest_elevation,
            'duration': self.duration,
            'distance': self.distance,
            'ladders': self.ladders,
            'bridges': self.bridges,
            'stairs': self.stairs,
            'vertigo': self.vertigo,
            **points
        }
