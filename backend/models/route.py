from datetime import datetime
from typing import TYPE_CHECKING

from geoalchemy2 import Geometry
from geoalchemy2.shape import to_shape
from sqlalchemy import Integer, String, Boolean, DateTime, func, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship

from configuration.database import Base

if TYPE_CHECKING:
    from models.rating import Rating


class Route(Base):
    __tablename__ = 'routes'
    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    name: Mapped[str] = mapped_column(String(150), nullable=False, unique=True)
    description: Mapped[str] = mapped_column(String(500), default='', nullable=False)

    type: Mapped[int] = mapped_column(Integer, default=0, nullable=False)

    technical_level: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    risk_level: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    physical_level: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    irregular_level: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    instability_level: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    slipperiness_level: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    obstacle_height_level: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    longitudinal_gradient_level: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    width_level: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    height_gain: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    height_loss: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    distance: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    duration: Mapped[int] = mapped_column(Integer, default=0, nullable=False)

    has_ladders: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    has_bridges: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    has_stairs: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    is_vertigo: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)

    points = mapped_column(Geometry(geometry_type='LINESTRING', srid=4326), nullable=False)

    ratings: Mapped[list["Rating"]] = relationship(back_populates="route", cascade="all, delete-orphan")

    @property
    def rating(self) -> float | None:
        if not self.ratings:
            return None
        return sum(rating.rating for rating in self.ratings) / len(self.ratings)

    @property
    def number_of_ratings(self) -> int:
        if not self.ratings:
            return 0
        return len(self.ratings)

    def to_json(self, detailed: bool = False):
        details = {}
        if detailed:
            details['points'] = list(map(
                lambda coord: {'lat': coord[0], 'lng': coord[1]},
                to_shape(self.points).coords
            ))
            details['ratings'] = [rating.to_json() for rating in self.ratings]
        else:
            lat, lng = to_shape(self.points).coords[0]
            details['start'] = {'lat': lat, 'lng': lng}

        return {
            'id': self.id,
            'name': self.name,
            'description': self.description,
            'type': self.type,
            'technical_level': self.technical_level,
            'risk_level': self.risk_level,
            'physical_level': self.physical_level,
            'irregular_level': self.irregular_level,
            'instability_level': self.instability_level,
            'slipperiness_level': self.slipperiness_level,
            'obstacle_height_level': self.obstacle_height_level,
            'longitudinal_gradient_level': self.longitudinal_gradient_level,
            'width_level': self.width_level,
            'height_loss': self.height_loss,
            'height_gain': self.height_gain,
            'duration': self.duration,
            'distance': self.distance,
            'has_ladders': self.has_ladders,
            'has_bridges': self.has_bridges,
            'has_stairs': self.has_stairs,
            'is_vertigo': self.is_vertigo,
            'rating': self.rating,
            'number_of_ratings': self.number_of_ratings,
            **details
        }


class SavedRoute(Base):
    __tablename__ = "saved_routes"
    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    date: Mapped[datetime] = mapped_column(DateTime, default=func.now())
    user_id: Mapped[int] = mapped_column(Integer, ForeignKey("users.id"))
    route_id: Mapped[int] = mapped_column(Integer, ForeignKey("routes.id"))
    route: Mapped[Route] = relationship()

    def to_json(self):
        return {
            'id': self.id,
            'date': self.date,
            'user_id': self.user_id,
            'route_id': self.route_id,
            'route': self.route.to_json()
        }
