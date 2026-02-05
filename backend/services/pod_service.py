import os
import uuid

from aiofiles import open
from fastapi import HTTPException
from geoalchemy2.shape import from_shape
from pydantic import ValidationError
from shapely.geometry.linestring import LineString
from sqlalchemy import select, func, Select
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session
from starlette.datastructures import FormData, UploadFile

from models import Mission, POD, PodImage, PodImageAssociativeTable, User
from schemas.mission import MissionStatus
from schemas.pod import PodSchemaIn, PodStatus, PodSchemaUpdateDataIn, PodQuerySchema, PodType
from schemas.route import Coordinate
from schemas.user import Role


class PodService:
    @staticmethod
    def get_all_pods(query: PodQuerySchema, session: Session) -> tuple[list[POD], int]:
        """
        Get all pods from the database using the provided query object.
        :param query: Query object
        :param session: Database session
        :return: The list of pods and the total number of pods with the current query
        """
        base_query = select(POD)

        if query.filters:
            if query.filters.users:
                base_query = PodService._apply_user_filter(base_query, query.filters.users)

            if query.filters.levels:
                for field, level_range in query.filters.levels.items():
                    base_query = PodService._apply_level_filter(base_query, field, level_range)

            if query.filters.status:
                base_query = PodService._apply_status_filter(base_query, query.filters.status)

            if query.filters.types:
                base_query = PodService._apply_type_filter(base_query, query.filters.types)

        if query.order_by:
            if query.order_by.order == 'asc':
                search_query = base_query.order_by(getattr(POD, query.order_by.key))
            else:
                search_query = base_query.order_by(getattr(POD, query.order_by.key).desc())
        else:
            search_query = base_query

        total: int = session.scalar(select(func.count()).select_from(base_query.subquery())) or 0
        pods: list[POD] = list(
            session.scalars(
                search_query
                .order_by(POD.id)
                .offset(query.offset)
                .limit(query.items_per_page)
            ).all()
        )

        return pods, total

    @staticmethod
    def get_pod(pod_id: int, session: Session, user: User | None = None) -> POD:
        """
        Get a pod by id.
        If no user is provided, only validated pods will be returned.
        If the user is an admin, they can always get any pod, if it exists.
        Otherwise, it only returns pods belonging to the provided user.
        :param pod_id: ID of the desired pod
        :param session: Database session
        :param user: Optional user object
        :return: Pod with the provided id
        :raises: HTTPException if the user is not allowed to access the pod, or when an SQLAlchemy exception is raised
        """
        try:
            statement = select(POD).where(POD.id == pod_id)

            if not user:
                statement = statement.where(POD.status == PodStatus.VALIDATED)
            elif not user.has_role(Role.ADMIN):
                statement = statement.where(POD.user_id == user.id)

            pod: POD | None = session.scalars(statement).one_or_none()

            if pod is None:
                raise HTTPException(status_code=404, detail="Pod does not exist")

            return pod
        except SQLAlchemyError:
            raise HTTPException(status_code=500, detail="Something went wrong while getting the POD.")

    @staticmethod
    async def create_pod(pod_schema: PodSchemaIn, images: list[UploadFile], session: Session, user: User) -> POD:
        """
        Creates a new pod, based on the provided PodSchemaIn
        :param pod_schema: PodSchema of the new pod
        :param images: Images that should be associated with the pod
        :param session: Database session
        :param user: Owner of the new pod
        :return: Newly created POD
        :raises: HTTPException if the user is not allowed to access the pod or mission
        """
        mission = session.scalar(select(Mission).where(Mission.id == pod_schema.mission_id, Mission.user_id == user.id))
        if mission is None:
            raise HTTPException(status_code=404, detail="Mission does not exist")

        pod_images = await PodService._create_pod_images(images)

        try:
            pod = POD.from_dict(pod_schema.model_dump(), exclude=["location"])
            pod.user_id = user.id
            pod.location = f"POINT({pod_schema.location[0]} {pod_schema.location[1]})"
            pod.images = pod_images
            pod.status = PodStatus.PENDING  # New Pods are always in the status "PENDING"

            session.add(pod)
            session.commit()

            return pod
        except Exception as e:
            session.rollback()
            for image in pod_images: PodService._delete_image(image.name)
            raise HTTPException(status_code=404, detail=str(e))

    @staticmethod
    async def update_pod(pod_id: int, pod_schema: PodSchemaIn, images: list[UploadFile], session: Session,
                         user: User) -> POD:
        """
        Updates an existing pod, based on the provided PodSchemaIn
        :param pod_id: Pod id of the pod that should be updated
        :param pod_schema: PodSchema with the new values
        :param images: List of images that should be associated with the pod. (Old images get deleted)
        :param session: Database session
        :param user: Owner of the pod
        :return: Updated pod model
        :raises: HTTPException, if the user is not allowed to update the pod
        """
        pod = PodService.get_pod(pod_id, session, user)
        PodService._pod_mission_check(pod, session, user)

        pod.update_from_dict(pod_schema.model_dump(), exclude=["date", "location"])
        pod.modification_date = pod_schema.date
        pod.location = f"POINT({pod_schema.location[0]} {pod_schema.location[1]})"
        session.flush()

        PodService._delete_pod_image(pod.images, session, source_id=pod.id)
        pod.images = await PodService._create_pod_images(images)
        session.commit()

        return pod

    @staticmethod
    def update_pod_data(pod_id: int, pod_schema: PodSchemaUpdateDataIn, session: Session, user: User) -> POD:
        """
        Updates an existing pod, based on the provided PodSchemaUpdateDataIn.
        Images do not get updated when calling this method.
        :param pod_id: Pod id of the pod that should be updated
        :param pod_schema: PodSchema with the new values
        :param session: Database session
        :param user: Owner of the pod
        :return: Updated pod model
        :raises: HTTPException, if the user is not allowed to update the pod
        """
        pod = PodService.get_pod(pod_id, session, user)
        PodService._pod_mission_check(pod, session, user)

        pod.update_from_dict(pod_schema.model_dump(), exclude=["date", "location"])
        pod.modification_date = pod_schema.date
        pod.location = f"POINT({pod_schema.location.lat} {pod_schema.location.lng})"
        session.commit()

        return pod

    @staticmethod
    async def delete_pod(pod_id: int, session: Session, user: User) -> None:
        """
        Delete an existing pod, based on the provided pod id.
        :param pod_id: Pod id of the pod that should be deleted
        :param session: Database session
        :param user: Owner of the pod
        :raises: HTTPException, if the user is not allowed to delete the pod
        """
        try:
            pod = PodService.get_pod(pod_id, session, user)
            PodService._pod_mission_check(pod, session, user)

            session.delete(pod)
            session.flush()

            PodService._delete_pod_image(pod.images, session)
            session.commit()
        except Exception as e:
            raise HTTPException(status_code=404, detail=str(e))

    @staticmethod
    def find_pods(route_data: list[Coordinate], session: Session) -> list[POD]:
        coordinates = list(map(lambda data: (data.lat, data.lng), route_data))
        route = LineString(coordinates)
        return PodService.find_pods_on_line_string(route, session)

    @staticmethod
    def find_pods_on_line_string(line_string: LineString, session: Session) -> list[POD]:
        try:
            # Use the PostGis ST_DWithing method to find the pods.
            # The radius 0.00009 is approximately 10 meters
            pods = list(session.scalars(select(POD).where(
                POD.location.ST_DWithin(from_shape(line_string, srid=4326), 0.00009),
                POD.status == PodStatus.VALIDATED
            )).all())

            return pods
        except SQLAlchemyError:
            raise HTTPException(status_code=500, detail="Something went wrong while searching pods")

    @staticmethod
    def get_pod_image(image_id: int, session: Session, user: User | None = None) -> PodImage:
        """
        Get a pod image based on the provided image id.
        If no user is provided, only images that are associated with at least one validated pod are returned.
        If the user is an admin, the image is always returned if it exists.
        Otherwise, it only returns an image, if it is validated or owned by the user.
        :param image_id: Image id of the desired image
        :param session: Database session
        :param user: Image owner
        :return: Desired pod image
        :raises: HTTPException, if the user is not allowed to get the pod image
        """
        try:
            image: PodImage | None = session.scalars(select(PodImage).where(PodImage.id == image_id)).one_or_none()

            if user:
                PodService._image_owner_check(image_id, session, user)
            else:
                PodService._image_validation_check(image_id, session)

            if image is None:
                raise HTTPException(status_code=404, detail="POD image not found")

            return image
        except SQLAlchemyError:
            raise HTTPException(status_code=500, detail="Something went wrong while getting the POD image.")

    @staticmethod
    def json_to_model(json_data: str) -> PodSchemaIn:
        """
        Converts a JSON string to a PodSchemaIn object
        :param json_data: JSON string
        :return: A PodSchemaIn object
        :raises: HTTPException, if the JSON string does not match the expected format.
        """
        try:
            return PodSchemaIn.model_validate_json(json_data)
        except ValidationError as error:
            raise HTTPException(status_code=422, detail=str(error)) from error

    @staticmethod
    def extract_images_from_form(form_data: FormData) -> list[UploadFile]:
        """
        Extracts images from a form data object to a list of Upload Files.
        It searches for key in this format: "image_<index>".
        :param form_data: Form data object
        :return: List of Upload Files
        :raises: HTTPException, if at least one image could not be loaded
        """
        try:
            images: list[UploadFile] = []

            for index in range(1, 4):
                image = form_data.get(f"image_{index}", None)
                if image is None: break
                if isinstance(image, UploadFile): images.append(image)

            return images
        except:
            raise HTTPException(status_code=500, detail="Images could not be loaded")

    @staticmethod
    def _pod_mission_check(pod: POD, session: Session, user: User) -> None:
        """
        Raises an HTTPException, if the pod should not be updated.
        This is the case if the mission is not in started and the pod is not in status "Requested Changes"
        For admins, no error is raised.
        :param session: Database session
        :param pod: The pod to check
        :param user: Accessing user
        """
        if user.has_role(Role.ADMIN):
            return

        mission: Mission | None = session.scalars(select(Mission).where(Mission.id == pod.mission_id)).one_or_none()

        if not mission:
            raise HTTPException(status_code=404, detail="Associated mission not found")

        if mission.status != MissionStatus.STARTED and pod.status != PodStatus.REQUESTED_CHANGES:
            raise HTTPException(status_code=403, detail="Pod can not be modified in the current state")

    @staticmethod
    async def _create_pod_images(images: list[UploadFile]) -> list[PodImage]:
        """
        Converts a list of Upload Files to a list of PodImages.
        The images are also saved directly to the file system.
        :param images: List of Upload Files
        :return: List of PodImages
        """
        pod_images: list[PodImage] = []

        for image in images:
            # Save images in the provided format, but with an uuid as the filename
            image_type = image.filename.split('.')[-1]
            pod_image = PodImage(name=f"{uuid.uuid4()}.{image_type}")
            await PodService._save_image(image, pod_image.name)
            pod_images.append(pod_image)

        return pod_images

    @staticmethod
    def _delete_pod_image(images: list[PodImage], session: Session, source_id: int | None = None) -> None:
        """
        Checks if the image is used by any POD.
        If it is not used, it can be deleted.
        :param images: List of PodImages to delete
        :param session: Database session
        :param source_id: ID of the pod that is trying to delete the images
        """
        source_query = []
        if source_id:
            source_query = [PodImageAssociativeTable.c.pod_id != source_id]

        for image in images:
            try:
                is_orphan = session.scalars(
                    select(PodImageAssociativeTable)
                    .where(PodImageAssociativeTable.c.image_id == image.id, *source_query)
                ).first() is None

                if is_orphan:
                    session.delete(image)
                    PodService._delete_image(image.name)
            except FileNotFoundError:
                pass

    @staticmethod
    def _image_validation_check(image_id: int, session: Session) -> None:
        """
        Check if there is at least one pod, which uses this image, that is validated
        :param image_id: Image id of the PodImage that should be checked
        :param session: Database session
        :raises: HTTPException if the image is not validated
        """
        pod = session.scalar(
            select(POD.id).where(
                POD.id.in_(
                    select(PodImageAssociativeTable.c.pod_id)
                    .where(PodImageAssociativeTable.c.image_id == image_id)
                ),
                POD.status == PodStatus.VALIDATED
            )
        )

        if pod is None:
            raise HTTPException(status_code=404, detail="POD image not found")

    @staticmethod
    def _image_owner_check(image_id: int, session: Session, user: User) -> None:
        """
        Check if the user is the owner of the image or an admin.
        If any Pod that uses this image is valid, no exception will be raised.
        :param image_id: Image id of the PodImage that should be checked
        :param session: Database session
        :param user: Owner of the PodImage
        :raises: HTTPException if the image does not belong to the user
        """
        if user.has_role(Role.ADMIN):
            return

        pods = session.execute(
            select(POD.user_id, POD.status).where(
                POD.id.in_(
                    select(PodImageAssociativeTable.c.pod_id)
                    .where(PodImageAssociativeTable.c.image_id == image_id)
                ),
            )
        ).all()

        # Check if any pod is validated
        non_valid_pod_user_ids = []
        for user_id, status in pods:
            if status == PodStatus.VALIDATED: return
            non_valid_pod_user_ids.append(user_id)

        # If no pod is validated, check if the user owns any of the pods
        if not user.id in non_valid_pod_user_ids:
            raise HTTPException(status_code=404, detail="POD image not found")

    @staticmethod
    async def _save_image(image: UploadFile, filename: str) -> None:
        """
        Saves an image to the file system.
        :param image: Upload File
        :param filename: Filename on the file system
        """
        async with open(f"./data/{filename}", 'wb') as out_file:
            content = await image.read()
            await out_file.write(content)

    @staticmethod
    def _delete_image(filename: str) -> None:
        """
        Deletes an image from the file system.
        :param filename: Filename on the file system
        """
        os.remove(f"./data/{filename}")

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
