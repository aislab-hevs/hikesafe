from fastapi import HTTPException
from shapely.geometry.linestring import LineString
from sqlalchemy import select
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from models import Mission, User, Segment
from schemas.mission import MissionSchemaIn, MissionStatus, SegmentSchema
from schemas.user import Role


class MissionService:
    @staticmethod
    def get_all_missions(session: Session, reference: bool = False) -> list[Mission]:
        """
        Get all missions from the database. Reference missions can be included.
        :param session: Database session
        :param reference: Set to true to include reference missions
        :return: List of all missions
        """
        try:
            return list(session.scalars(select(Mission).filter_by(reference=reference)).all())
        except SQLAlchemyError:
            raise HTTPException(status_code=500, detail="Something went wrong while retrieving missions")

    @staticmethod
    def get_mission_by_id(mission_id: int, session: Session) -> Mission:
        """
        Get a specific mission by id
        :param mission_id: The mission id
        :param session: Database session
        :return: The mission with the specified id
        """
        try:
            mission: Mission | None = session.scalars(select(Mission).filter_by(id=mission_id)).one_or_none()

            if not mission:
                raise HTTPException(status_code=404, detail="Mission not found")

            return mission
        except SQLAlchemyError:
            raise HTTPException(status_code=500, detail="Something went wrong while retrieving mission")

    @staticmethod
    def create_mission(mission: MissionSchemaIn, session: Session, user: User) -> Mission:
        """
        Creates a new mission and saves it to the database.
        :param mission: Mission schema containing all the necessary information
        :param session: Database session
        :param user: The creator of the mission
        :return: The newly created mission
        """
        try:
            segments = MissionService._find_segments(mission.segments, session)

            # All new missions start in the TO_DO state
            new_mission = Mission(
                user_id=mission.user_id,
                creator_id=user.id,
                due_date=mission.due_date,
                reference=mission.reference,
                name=mission.name,
                segments=segments,
                status=MissionStatus.TO_DO
            )

            session.add(new_mission)
            session.commit()

            return new_mission
        except SQLAlchemyError:
            raise HTTPException(status_code=500, detail="Something went wrong while creating the mission")

    @staticmethod
    def update_mission(mission_id: int, updated_mission: MissionSchemaIn, session: Session) -> Mission:
        """
        Update the mission with the provided id, based on the provided mission schema
        :param mission_id: ID of the mission to be updated
        :param updated_mission: New mission data
        :param session: Database session
        :return: Updated mission
        """
        try:
            mission: Mission = MissionService.get_mission_by_id(mission_id, session)

            if mission.status != MissionStatus.TO_DO:
                raise HTTPException(status_code=400, detail="Started missions can not be modified")

            mission.name = updated_mission.name
            mission.user_id = updated_mission.user_id
            mission.due_date = updated_mission.due_date
            mission.reference = updated_mission.reference
            mission.segments = MissionService._find_segments(updated_mission.segments, session)

            session.commit()
            return mission
        except SQLAlchemyError:
            raise HTTPException(status_code=500, detail="Something went wrong while updating the mission")

    @staticmethod
    def update_mission_status(mission_id: int, status: MissionStatus, session: Session, user: User):
        """
        Updates the mission status of the mission with the provided ID.
        Only the owner and admins can update the mission status.
        :param mission_id: Mission id of the mission to be updated
        :param status: The new mission status
        :param session: Database session
        :param user: User which is trying to update the mission
        """
        search_kwargs = {'id': mission_id}
        if not user.has_role(Role.ADMIN): search_kwargs['user_id'] = user.id

        try:
            mission: Mission | None = session.scalars(select(Mission).filter_by(**search_kwargs)).one_or_none()

            if not mission:
                raise HTTPException(status_code=404, detail="Mission not found")

            mission.status = status.value
            session.commit()
        except SQLAlchemyError:
            raise HTTPException(status_code=500, detail="Something went wrong while updating the mission")

    @staticmethod
    def delete_mission(mission_id: int, session: Session):
        """
        Deletes the mission with the provided mission id.
        :param mission_id: Mission ID of the mission to be deleted
        :param session: Database session
        """
        try:
            mission: Mission = MissionService.get_mission_by_id(mission_id, session)
            session.delete(mission)
            session.commit()
        except SQLAlchemyError:
            raise HTTPException(status_code=500, detail="Something went wrong while deleting the mission")

    @staticmethod
    def _find_segments(segments: list[SegmentSchema], session: Session) -> list[Segment]:
        """
        Returns a list of segments based on the provided list of segment schemas.
        It also saves all segments, which have not been saved yet.
        :param segments: List of segment schemas
        :param session: Database session
        :return: List of database segments
        """
        db_segments: list[Segment] = []

        for segment in segments:
            # Check for each segment, if it was already saved in the db, otherwise save it
            db_segment: Segment | None = session.scalars(
                select(Segment).filter_by(swisstopo_id=segment.id)
            ).one_or_none()

            if not db_segment:
                db_segment: Segment = Segment(swisstopo_id=segment.id, points=LineString(segment.coordinates).wkt)
                session.add(db_segment)

            db_segments.append(db_segment)

        return db_segments
