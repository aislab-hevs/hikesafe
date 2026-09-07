from datetime import datetime

from geoalchemy2 import Geometry
from geoalchemy2.shape import to_shape
from sqlalchemy import Integer, String, Boolean, DateTime, func, ForeignKey, Enum
from sqlalchemy.orm import Mapped, mapped_column, relationship

from configuration.database import Base
from models.language import Language
from schemas.pod import PodStatus, PodType


class PodImage(Base):
    __tablename__ = 'images'
    id: Mapped[int] = mapped_column(Integer, primary_key=True, nullable=False)
    name: Mapped[str] = mapped_column(String(40), nullable=False)

    pod_id: Mapped[int] = mapped_column(ForeignKey('pods.id'), nullable=False)
    pod: Mapped["POD"] = relationship(back_populates="images")


class POD(Base):
    __tablename__ = 'pods'
    id: Mapped[int] = mapped_column(Integer, primary_key=True, nullable=False)

    type: Mapped[PodType] = mapped_column(Enum(PodType), nullable=False)
    description: Mapped[str] = mapped_column(String(250), nullable=True)

    date: Mapped[datetime] = mapped_column(DateTime, default=func.now())
    modification_date: Mapped[datetime] = mapped_column(DateTime, nullable=True)

    user_id: Mapped[int] = mapped_column(Integer, ForeignKey("users.id"), nullable=True)
    mission_id: Mapped[int] = mapped_column(Integer, ForeignKey("missions.id"), nullable=True)

    technical_level: Mapped[int] = mapped_column(Integer, default=0)
    risk_level: Mapped[int] = mapped_column(Integer, default=0)
    irregular_level: Mapped[int] = mapped_column(Integer, default=0)
    instability_level: Mapped[int] = mapped_column(Integer, default=0)
    slipperiness_level: Mapped[int] = mapped_column(Integer, default=0)
    obstacle_height_level: Mapped[int] = mapped_column(Integer, default=0)
    longitudinal_gradient_level: Mapped[int] = mapped_column(Integer, default=0)
    longitudinal_gradient_danger_level: Mapped[int] = mapped_column(Integer, default=0)
    width_level: Mapped[int] = mapped_column(Integer, default=0)
    downstream_slope_gradient: Mapped[int] = mapped_column(Integer, default=0)
    downstream_slope_length: Mapped[int] = mapped_column(Integer, default=0)

    has_ladders: Mapped[bool] = mapped_column(Boolean, default=False)
    has_bridges: Mapped[bool] = mapped_column(Boolean, default=False)
    has_stairs: Mapped[bool] = mapped_column(Boolean, default=False)
    is_vertigo: Mapped[bool] = mapped_column(Boolean, default=False)
    is_narrow: Mapped[bool] = mapped_column(Boolean, default=False)
    has_steep_transversal_incline: Mapped[bool] = mapped_column(Boolean, default=False)
    has_hand_help: Mapped[bool] = mapped_column(Boolean, default=False)
    is_forest_path: Mapped[bool] = mapped_column(Boolean, default=False)
    is_ridge: Mapped[bool] = mapped_column(Boolean, default=False)
    has_upstream_obstacle: Mapped[bool] = mapped_column(Boolean, default=False)
    is_slope_towards_fall: Mapped[bool] = mapped_column(Boolean, default=False)
    is_poorly_marked: Mapped[bool] = mapped_column(Boolean, default=False)
    has_special_impact_situation: Mapped[bool] = mapped_column(Boolean, default=False)
    probable_impact: Mapped[bool] = mapped_column(Boolean, default=False)
    has_safety_guardrail: Mapped[bool] = mapped_column(Boolean, default=False)
    has_ropes: Mapped[bool] = mapped_column(Boolean, default=False)
    has_icy_passage: Mapped[bool] = mapped_column(Boolean, default=False)
    has_stream: Mapped[bool] = mapped_column(Boolean, default=False)

    location = mapped_column(Geometry(geometry_type="POINT", srid=4326), nullable=False)
    images: Mapped[list["PodImage"]] = relationship(back_populates="pod", cascade="all, delete-orphan, save-update")

    language: Mapped[Language] = mapped_column(Enum(Language), nullable=False)
    is_deleted: Mapped[bool] = mapped_column(Boolean, default=False)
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
