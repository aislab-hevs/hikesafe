from datetime import date
from typing import List

from geoalchemy2 import Geometry
from geoalchemy2.shape import to_shape
from sqlalchemy import Integer, String, Boolean, ForeignKey, Date, Enum
from sqlalchemy.orm import Mapped, mapped_column, relationship

from configuration.database import Base
from models.pod import POD
from schemas.mission import MissionStatus


class Mission(Base):
    __tablename__ = 'missions'
    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    creator_id: Mapped[int] = mapped_column(ForeignKey('users.id'), nullable=False)
    user_id: Mapped[int] = mapped_column(ForeignKey('users.id'), nullable=False)
    name: Mapped[str] = mapped_column(String(50), nullable=False)
    reference: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    due_date: Mapped[date] = mapped_column(Date, nullable=False)
    segments: Mapped[List["Segment"]] = relationship(secondary="mission_segments")
    pods: Mapped[List["POD"]] = relationship(POD)
    status: Mapped[str] = mapped_column(Enum(MissionStatus))

    def to_json(self, detailed=False):
        details = {}
        if detailed:
            self.pods.sort(key=lambda pod: pod.id)
            details['segments'] = [segment.to_json() for segment in self.segments]
            details['pods'] = [pods.to_json() for pods in self.pods]

        return {
            'id': self.id,
            'creator_id': self.creator_id,
            'user_id': self.user_id,
            'name': self.name,
            'reference': self.reference,
            'due_date': self.due_date,
            'status': MissionStatus(self.status).name,
            **details
        }


class Segment(Base):
    __tablename__ = 'segments'
    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    swisstopo_id: Mapped[int] = mapped_column(Integer, unique=True, nullable=False)
    points = mapped_column(Geometry(geometry_type='LINESTRING', srid=4326), nullable=False)

    def to_json(self):
        return {
            'id': self.swisstopo_id,
            'coordinates': [[lat, lng] for lat, lng in to_shape(self.points).coords]
        }


class MissionSegments(Base):
    __tablename__ = 'mission_segments'
    mission_id: Mapped[int] = mapped_column(ForeignKey('missions.id'), primary_key=True)
    segment_id: Mapped[int] = mapped_column(ForeignKey('segments.id'), primary_key=True)
