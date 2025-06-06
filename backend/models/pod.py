from datetime import datetime
from typing import List

from geoalchemy2 import Geometry
from geoalchemy2.shape import to_shape
from sqlalchemy import Integer, String, Boolean, DateTime, func, ForeignKey, Table, Column, Enum
from sqlalchemy.orm import Mapped, mapped_column, relationship

from configuration.database import Base
from models.language import Language
from schemas.pod import PodStatus


class PodType(Base):
    __tablename__ = 'pod_types'
    id: Mapped[int] = mapped_column(Integer, primary_key=True, nullable=False)
    name: Mapped[str] = mapped_column(String(50), nullable=False)

    def to_json(self):
        return {
            'id': self.id,
            'name': self.name,
        }


class PodImage(Base):
    __tablename__ = 'images'
    id: Mapped[int] = mapped_column(Integer, primary_key=True, nullable=False)
    name: Mapped[str] = mapped_column(String(40), nullable=False)


PodImageAssociativeTable = Table(
    'pod_images',
    Base.metadata,
    Column('pod_id', ForeignKey('pods.id')),
    Column('image_id', ForeignKey('images.id'))
)


class POD(Base):
    __tablename__ = 'pods'
    id: Mapped[int] = mapped_column(Integer, primary_key=True, nullable=False)

    type_id: Mapped[int] = mapped_column(ForeignKey('pod_types.id'), nullable=True)
    description: Mapped[String] = mapped_column(String(250), nullable=True)

    date: Mapped[datetime] = mapped_column(DateTime, default=func.now())
    modification_date: Mapped[datetime] = mapped_column(DateTime, nullable=True)

    user_id: Mapped[int] = mapped_column(Integer, ForeignKey("users.id"), nullable=True)
    mission_id: Mapped[int] = mapped_column(Integer, ForeignKey("missions.id"), nullable=True)

    technical_level: Mapped[Integer] = mapped_column(Integer, default=0)
    risk_level: Mapped[Integer] = mapped_column(Integer, default=0)
    irregular_level: Mapped[Integer] = mapped_column(Integer, default=0)
    instability_level: Mapped[Integer] = mapped_column(Integer, default=0)
    slipperiness_level: Mapped[Integer] = mapped_column(Integer, default=0)
    obstacle_height_level: Mapped[Integer] = mapped_column(Integer, default=0)
    longitudinal_gradient_level: Mapped[Integer] = mapped_column(Integer, default=0)
    longitudinal_gradient_danger_level: Mapped[Integer] = mapped_column(Integer, default=0)
    width_level: Mapped[Integer] = mapped_column(Integer, default=0)
    downstream_slope_gradient: Mapped[Integer] = mapped_column(Integer, default=0)
    downstream_slope_length: Mapped[Integer] = mapped_column(Integer, default=0)

    has_ladders: Mapped[Boolean] = mapped_column(Boolean, default=False)
    has_bridges: Mapped[Boolean] = mapped_column(Boolean, default=False)
    has_stairs: Mapped[Boolean] = mapped_column(Boolean, default=False)
    is_vertigo: Mapped[Boolean] = mapped_column(Boolean, default=False)
    is_narrow: Mapped[Boolean] = mapped_column(Boolean, default=False)
    has_steep_transversal_incline: Mapped[Boolean] = mapped_column(Boolean, default=False)
    has_hand_help: Mapped[Boolean] = mapped_column(Boolean, default=False)
    is_forest_path: Mapped[Boolean] = mapped_column(Boolean, default=False)
    is_ridge: Mapped[Boolean] = mapped_column(Boolean, default=False)
    has_upstream_obstacle: Mapped[Boolean] = mapped_column(Boolean, default=False)
    is_slope_towards_fall: Mapped[Boolean] = mapped_column(Boolean, default=False)
    is_poorly_marked: Mapped[Boolean] = mapped_column(Boolean, default=False)
    has_special_impact_situation: Mapped[Boolean] = mapped_column(Boolean, default=False)
    probable_impact: Mapped[Boolean] = mapped_column(Boolean, default=False)
    has_safety_guardrail: Mapped[Boolean] = mapped_column(Boolean, default=False)
    has_ropes: Mapped[Boolean] = mapped_column(Boolean, default=False)
    has_icy_passage: Mapped[Boolean] = mapped_column(Boolean, default=False)
    has_stream: Mapped[Boolean] = mapped_column(Boolean, default=False)

    location = mapped_column(Geometry(geometry_type='POINT', srid=4326), nullable=False)
    images: Mapped[List["PodImage"]] = relationship(secondary=PodImageAssociativeTable, cascade="save-update")

    language: Mapped[Language] = mapped_column(Enum(Language), nullable=False)
    is_deleted: Mapped[Boolean] = mapped_column(Boolean, default=False)
    status: Mapped[PodStatus] = mapped_column(Enum(PodStatus), nullable=False)

    def to_json(self):
        fields = self.__table__.columns.keys()

        result = {}

        for field in fields:
            value = getattr(self, field)
            if field == 'location':
                coordinates = to_shape(value)
                result[field] = {
                    'lat': coordinates.x,
                    'lng': coordinates.y
                }
            elif field in ['date', 'modification_date'] and value:
                result[field] = str(value)
            else:
                result[field] = value

        result['images'] = [image.id for image in self.images]
        return result
