from abc import abstractmethod

from shapely.geometry.linestring import LineString

from models import POD, PodImage
from repositories.database_repository import DatabaseRepository
from schemas.pod import PodQuerySchema, PodSchemaBase, PodStatus


class AbstractPodRepository(DatabaseRepository):
    @abstractmethod
    def get_all_pods(self, query: PodQuerySchema) -> tuple[list[POD], int]:
        """
        Get all pods matching the provided query parameters from the database.

        - You can set pagination options using **query.items_per_page** and **query.page**.
        - You can set filters for **users**, **levels**, **status** and **types** using **query.filters**.
        - You can order by any pod field, asc or desc.

        :param query: PodQuerySchema
        :return: a tuple of (all pods, total number of pods)
        """
        pass

    @abstractmethod
    def get_pod_by_id(self, pod_id: int, user_id: int | None = None, status: PodStatus | None = None) -> POD | None:
        """
        Get a pod by id from the database.
        You can further filter by user_id or status if necessary.
        :param pod_id: Pod id
        :param user_id: Optional user id
        :param status: Optional pod status
        :return: The pod model if found, otherwise None
        """
        pass

    @abstractmethod
    def add_pod(self, pod: POD) -> None:
        """
        Add a pod to the database.
        You need to call commit separately, to save the changes.
        :param pod: Pod to add
        """
        pass

    @abstractmethod
    def update_pod(self, pod: POD, updated_pod: PodSchemaBase, location: str | None = None,
                   images: list[PodImage] | None = None, status: PodStatus | None = None) -> None:
        """
        Update a pod based on the provided schema and additional parameters in the database.
        You need to call commit separately, to save the changes.
        :param pod: Pod to update
        :param updated_pod: Schema containing the necessary fields to update
        :param location: Optional pod location
        :param images: Optional pod images list
        :param status: Optional pod status
        """
        pass

    @abstractmethod
    def delete_pod(self, pod: POD) -> None:
        """
        Deletes a pod from the database if it exists.
        You need to call commit separately, to save the changes.
        :param pod: Pod to be deleted
        """
        pass

    @abstractmethod
    def find_pods_on_line_string(self, line_string: LineString) -> list[POD]:
        """
        Finds all pods in an approximate 10m radius from the provided line string.
        :param line_string: LineString
        :return: Pods close or on the line string
        """
        pass

    @abstractmethod
    def get_pod_image_by_id(self, image_id: int) -> PodImage | None:
        """
        Get a pod image by its id from the database.
        :param image_id: Pod image id
        :return: PodImage model if found, otherwise None
        """
        pass
