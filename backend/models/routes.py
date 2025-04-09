from geoalchemy2 import Geometry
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

    points: Mapped[str] = mapped_column(Geometry(geometry_type='LINESTRING', srid=4326), nullable=False)
