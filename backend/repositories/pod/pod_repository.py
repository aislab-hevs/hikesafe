from datetime import datetime

from geoalchemy2.shape import from_shape
from shapely.geometry.linestring import LineString
from sqlalchemy import select, func, Select
from sqlalchemy.exc import SQLAlchemyError, IntegrityError
from sqlalchemy.orm import Session

from exceptions import DatabaseException, IntegrityException
from models import POD, PodImage
from repositories.pod.abstract_pod_repository import AbstractPodRepository
from schemas.pod import PodQuerySchema, PodStatus, PodType, PodSchemaBase


class PodRepository(AbstractPodRepository):
    session: Session

    def __init__(self, session: Session):
        self.session = session

    def get_all_pods(self, query: PodQuerySchema) -> tuple[list[POD], int]:
        base_query = select(POD)

        if query.filters:
            if query.filters.users:
                base_query = PodRepository._apply_user_filter(base_query, query.filters.users)

            if query.filters.levels:
                for field, level_range in query.filters.levels.items():
                    base_query = PodRepository._apply_level_filter(base_query, field, level_range)

            if query.filters.status:
                base_query = PodRepository._apply_status_filter(base_query, query.filters.status)

            if query.filters.types:
                base_query = PodRepository._apply_type_filter(base_query, query.filters.types)

        if query.order_by:
            if query.order_by.order == 'asc':
                search_query = base_query.order_by(getattr(POD, query.order_by.key))
            else:
                search_query = base_query.order_by(getattr(POD, query.order_by.key).desc())
        else:
            search_query = base_query

        try:
            total: int = self.session.scalar(select(func.count()).select_from(base_query.subquery())) or 0
            pods: list[POD] = list(
                self.session.scalars(
                    search_query
                    .order_by(POD.id)
                    .offset(query.offset)
                    .limit(query.items_per_page)
                ).all()
            )

            return pods, total
        except SQLAlchemyError:
            raise DatabaseException()

    def get_pod_by_id(self, pod_id: int, user_id: int | None = None, status: PodStatus | None = None) -> POD | None:
        try:
            query = select(POD).filter_by(id=pod_id)

            if user_id: query = query.filter_by(user_id=user_id)
            if status: query = query.filter_by(status=status)

            return self.session.scalars(query).one_or_none()
        except SQLAlchemyError:
            raise DatabaseException()

    def add_pod(self, pod: POD) -> None:
        try:
            self.session.add(pod)
        except SQLAlchemyError:
            raise DatabaseException()

    def update_pod(self, pod: POD, updated_pod: PodSchemaBase, location: str | None = None,
                   images: list[PodImage] | None = None, status: PodStatus | None = None) -> None:
        try:
            pod.update_from_dict(updated_pod.model_dump(), exclude=["date", "location"])

            pod.modification_date = datetime.now()
            if location is not None: pod.location = location
            if images is not None: pod.images = images
            if status is not None: pod.status = status
        except SQLAlchemyError:
            raise DatabaseException()

    def delete_pod(self, pod: POD) -> None:
        try:
            self.session.delete(pod)
        except SQLAlchemyError:
            raise DatabaseException()

    def find_pods_on_line_string(self, line_string: LineString) -> list[POD]:
        try:
            # Use the PostGis ST_DWithing method to find the pods.
            # The radius 0.00009 is approximately 10 meters
            return list(self.session.scalars(select(POD).where(
                POD.location.ST_DWithin(from_shape(line_string, srid=4326), 0.00009),
                POD.status == PodStatus.VALIDATED
            )).all())
        except SQLAlchemyError:
            raise DatabaseException()

    def get_pod_image_by_id(self, image_id: int) -> PodImage | None:
        try:
            return self.session.scalars(select(PodImage).filter_by(id=image_id)).one_or_none()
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

    @staticmethod
    def _apply_user_filter(query: Select[tuple[POD]], user_ids: list[int]):
        """
        Applies a user filter to an existing pod select query.
        :param query: Pod select query
        :param user_ids: List of user ids to filter with
        :return: Updated select query
        """
        if len(user_ids) == 1:
            return query.where(POD.user_id == user_ids[0])
        return query.where(POD.user_id.in_(user_ids))

    @staticmethod
    def _apply_level_filter(query: Select[tuple[POD]], field: str, level_range: tuple[int, int]):
        """
        Applies a level filter to an existing pod select query.
        :param query: Pod select query
        :param field: Level name to filter with
        :param level_range: Min and max level range
        :return: Updated select query
        """
        attribute = getattr(POD, field)
        if level_range[0] == level_range[1]:
            return query.where(attribute == level_range[0])
        return query.where(attribute >= level_range[0]).where(attribute <= level_range[1])

    @staticmethod
    def _apply_status_filter(query: Select[tuple[POD]], status: list[PodStatus]):
        """
        Applies a status filter to an existing pod select query.
        :param query: Pod select query
        :param status: Status to filter with
        :return: Updated select query
        """
        return query.where(POD.status.in_(status))

    @staticmethod
    def _apply_type_filter(query: Select[tuple[POD]], types: list[PodType]):
        """
        Applies a type filter to an existing pod select query.
        :param query: Pod select query
        :param types: Types to filter with
        :return: Updated select query
        """
        return query.where(POD.type.in_(types))
