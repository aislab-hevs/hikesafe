from abc import abstractmethod

from models import Mission, Segment
from repositories.database_repository import DatabaseRepository
from schemas.mission import MissionStatus


class AbstractMissionRepository(DatabaseRepository):
    @abstractmethod
    def get_all_mission(self, reference: bool = False) -> list[Mission]:
        """
        Get all missions from the database.
        :param reference: True if reference missions should be included
        :return: List of all missions
        """
        pass

    @abstractmethod
    def get_mission_by_id(self, mission_id: int, user_id: int | None = None) -> Mission | None:
        """
        Get a mission by id from the database.
        You can further filter by the user_id if necessary.
        :param mission_id: Mission id
        :param user_id: Optional user id
        :return: The Mission model if found, otherwise None
        """
        pass

    @abstractmethod
    def add_mission(self, mission: Mission) -> None:
        """
        Add a new mission to the database.
        You need to call commit separately, to save the changes.
        :param mission: Mission to add
        """
        pass

    @abstractmethod
    def update_mission(self, mission: Mission, updated_mission: Mission) -> None:
        """
        Update an existing mission using the provided updated missions fields.
        You need to call commit separately, to save the changes.
        :param mission: Mission to update
        :param updated_mission: Updated mission
        """
        pass

    @abstractmethod
    def update_mission_status(self, mission: Mission, status: MissionStatus) -> None:
        """
        Updates the mission status of the provided mission.
        You need to call commit separately, to save the changes.
        :param mission: Mission to update
        :param status: Mission status
        """
        pass

    @abstractmethod
    def delete_mission(self, mission: Mission) -> None:
        """
        Deletes a mission from the database, if it exists.
        You need to call commit separately, to save the changes.
        :param mission: Mission to delete
        """
        pass

    @abstractmethod
    def get_segment_by_id(self, segment_id) -> Segment | None:
        """
        Get a segment by id from the database.
        You need to call commit separately, to save the changes.
        :param segment_id: Segment id
        :return: The Segment model if found, otherwise None
        """
        pass

    @abstractmethod
    def add_segment(self, segment: Segment) -> None:
        """
        Add a segment to the database.
        You need to call commit separately, to save the changes.
        :param segment: Segment to add
        """
        pass
