from sqlalchemy import select
from sqlalchemy.exc import SQLAlchemyError, IntegrityError
from sqlalchemy.orm import Session

from exceptions import IntegrityException, DatabaseException
from models import Mission, Segment
from repositories.mission.abstract_mission_repository import AbstractMissionRepository
from schemas.mission import MissionStatus


class MissionRepository(AbstractMissionRepository):
    session: Session

    def __init__(self, session: Session):
        self.session = session

    def get_all_mission(self, reference: bool = False) -> list[Mission]:
        try:
            return list(self.session.scalars(select(Mission).filter_by(reference=reference)).all())
        except SQLAlchemyError:
            raise DatabaseException()

    def get_mission_by_id(self, mission_id: int, user_id: int | None = None) -> Mission | None:
        try:
            query = select(Mission).filter_by(id=mission_id)
            if user_id: query = query.filter_by(user_id=user_id)

            return self.session.scalars(query).one_or_none()
        except SQLAlchemyError:
            raise DatabaseException()

    def add_mission(self, mission: Mission) -> None:
        try:
            self.session.add(mission)
        except SQLAlchemyError:
            raise DatabaseException()

    def update_mission(self, mission: Mission, updated_mission: Mission) -> None:
        try:
            mission.name = updated_mission.name
            mission.user_id = updated_mission.user_id
            mission.due_date = updated_mission.due_date
            mission.reference = updated_mission.reference
            mission.segments = updated_mission.segments
        except SQLAlchemyError:
            raise DatabaseException()

    def update_mission_status(self, mission: Mission, status: MissionStatus) -> None:
        try:
            mission.status = status.value
        except SQLAlchemyError:
            raise DatabaseException()

    def delete_mission(self, mission: Mission) -> None:
        try:
            self.session.delete(mission)
        except SQLAlchemyError:
            raise DatabaseException()

    def get_segment_by_id(self, segment_id) -> Segment | None:
        try:
            return self.session.scalars(select(Segment).filter_by(swisstopo_id=segment_id)).one_or_none()
        except SQLAlchemyError:
            raise DatabaseException()

    def add_segment(self, segment: Segment) -> None:
        try:
            self.session.add(segment)
        except SQLAlchemyError:
            raise DatabaseException()

    def commit(self):
        try:
            self.session.commit()
        except IntegrityError:
            raise IntegrityException()
        except SQLAlchemyError:
            raise DatabaseException()

    def rollback(self):
        self.session.rollback()
