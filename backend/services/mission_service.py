from shapely.geometry.linestring import LineString

from exceptions import ItemNotFoundException, DatabaseException, ItemModificationForbiddenException
from models import Mission, User, Segment
from repositories.mission import AbstractMissionRepository
from schemas.mission import MissionSchemaIn, MissionStatus, SegmentSchema
from schemas.user import Role


class MissionService:
    def __init__(self, repository: AbstractMissionRepository):
        self.repository = repository

    def get_all_missions(self, reference: bool = False) -> list[Mission]:
        """
        Get all missions from the database. Reference missions can be included.
        :param reference: Set to true to include reference missions
        :return: List of all missions
        """
        return self.repository.get_all_mission(reference)

    def get_mission_by_id(self, mission_id: int) -> Mission:
        """
        Get a specific mission by id
        :param mission_id: The mission id
        :return: The mission with the specified id
        :raises ItemNotFoundException: If the mission does not exist
        """
        mission: Mission | None = self.repository.get_mission_by_id(mission_id)

        if not mission:
            raise ItemNotFoundException()

        return mission

    def create_mission(self, mission: MissionSchemaIn, user: User) -> Mission:
        """
        Creates a new mission and saves it to the database.
        :param mission: Mission schema containing all the necessary information
        :param user: The creator of the mission
        :return: The newly created mission
        """
        try:
            # All new missions start in the TO_DO state
            new_mission = Mission(
                user_id=mission.user_id,
                creator_id=user.id,
                due_date=mission.due_date,
                reference=mission.reference,
                name=mission.name,
                segments=self._find_segments(mission.segments),
                status=MissionStatus.TO_DO
            )

            self.repository.add_mission(new_mission)
            self.repository.commit()
            return new_mission
        except DatabaseException as exception:
            self.repository.rollback()
            raise exception

    def update_mission(self, mission_id: int, updated_mission: MissionSchemaIn) -> Mission:
        """
        Update the mission with the provided id, based on the provided mission schema.
        :param mission_id: ID of the mission to be updated
        :param updated_mission: New mission data
        :return: Updated mission
        :raises ItemNotFoundException: If the mission does not exist
        :raises ItemModificationForbiddenException: If the mission is in the state **TO_DO**
        """
        mission: Mission = self.get_mission_by_id(mission_id)

        if mission.status != MissionStatus.TO_DO:
            raise ItemModificationForbiddenException()

        try:
            self.repository.update_mission(mission,
                                           Mission(name=updated_mission.name, user_id=updated_mission.user_id,
                                                   due_date=updated_mission.due_date,
                                                   reference=updated_mission.reference,
                                                   segments=self._find_segments(updated_mission.segments)))
            self.repository.commit()

            return mission
        except DatabaseException as exception:
            self.repository.rollback()
            raise exception

    def update_mission_status(self, mission_id: int, status: MissionStatus, user: User):
        """
        Updates the mission status of the mission with the provided ID.
        Only the owner and admins can update the mission status.
        :param mission_id: Mission id of the mission to be updated
        :param status: The new mission status
        :param user: User which is trying to update the mission
        :raises ItemNotFoundException: If the mission does not exist
        :raises ItemModificationForbiddenException: If the mission status does not allow the update
        """
        if user.has_role(Role.ADMIN):
            mission = self.repository.get_mission_by_id(mission_id)
            is_admin = True
        else:
            mission = self.repository.get_mission_by_id(mission_id, user.id)
            is_admin = False

        if not mission:
            raise ItemNotFoundException()

        if is_admin and (mission.status != MissionStatus.TO_VALIDATE or status != MissionStatus.VALIDATED):
            raise ItemModificationForbiddenException()
        elif not is_admin:
            if mission.status == MissionStatus.TO_VALIDATE or mission.status == MissionStatus.VALIDATED:
                raise ItemModificationForbiddenException()
            if status == MissionStatus.TO_DO or status == MissionStatus.VALIDATED:
                raise ItemModificationForbiddenException()

        try:
            self.repository.update_mission_status(mission, status)
            self.repository.commit()
        except DatabaseException as exception:
            self.repository.rollback()
            raise exception

    def delete_mission(self, mission_id: int):
        """
        Deletes the mission with the provided mission id.
        :param mission_id: Mission ID of the mission to be deleted
        :raises ItemNotFoundException: If the mission does not exist
        """
        mission: Mission = self.get_mission_by_id(mission_id)
        try:
            self.repository.delete_mission(mission)
            self.repository.commit()
        except DatabaseException as exception:
            self.repository.rollback()
            raise exception

    def _find_segments(self, segments: list[SegmentSchema]) -> list[Segment]:
        """
        Returns a list of segments based on the provided list of segment schemas.
        It also saves all segments, which have not been saved yet.
        :param segments: List of segment schemas
        :return: List of database segments
        """
        db_segments: list[Segment] = []

        for segment in segments:
            # Check for each segment, if it was already saved in the db, otherwise save it
            db_segment: Segment | None = self.repository.get_segment_by_id(segment.id)

            if not db_segment:
                db_segment: Segment = Segment(swisstopo_id=segment.id, points=LineString(segment.coordinates).wkt)
                self.repository.add_segment(db_segment)

            db_segments.append(db_segment)

        return db_segments
