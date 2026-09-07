import uuid

from pydantic import ValidationError
from shapely.geometry.linestring import LineString
from starlette.datastructures import FormData, UploadFile

from exceptions import ItemOwnershipException, ItemNotFoundException, ItemModificationForbiddenException, \
    DatabaseException, InvalidModelException, FileCouldNotBeLoadedException
from models import Mission, POD, PodImage, User
from repositories.file_image import AbstractFileImageRepository
from repositories.mission import AbstractMissionRepository
from repositories.pod import AbstractPodRepository
from schemas.mission import MissionStatus
from schemas.pod import PodSchemaIn, PodStatus, PodSchemaUpdateDataIn, PodQuerySchema, PodSchemaBase
from schemas.route import Coordinate
from schemas.user import Role


class PodService:
    pod_repository: AbstractPodRepository
    mission_repository: AbstractMissionRepository
    file_image_repository: AbstractFileImageRepository

    def __init__(self, pod_repository: AbstractPodRepository, mission_repository: AbstractMissionRepository,
                 file_image_repository: AbstractFileImageRepository):
        self.pod_repository = pod_repository
        self.mission_repository = mission_repository
        self.file_image_repository = file_image_repository

    def get_all_pods(self, query: PodQuerySchema) -> tuple[list[POD], int]:
        """
        Get all pods from the database using the provided query object.
        :param query: Query object
        :return: The list of pods and the total number of pods with the current query
        """
        return self.pod_repository.get_all_pods(query)

    def get_pod(self, pod_id: int, user: User | None = None) -> POD:
        """
        Get a pod by id.
        If no user is provided, only validated pods will be returned.
        If the user is an admin, they can always get any pod, if it exists.
        Otherwise, it only returns pods belonging to the provided user.
        :param pod_id: Pod id
        :param user: Optional user object
        :return: Pod with the provided id
        :raises ItemOwnershipException: if the user is not allowed to access the pod or if the pod does not exist
        """
        if not user:
            pod = self.pod_repository.get_pod_by_id(pod_id, status=PodStatus.VALIDATED)
        elif user.has_role(Role.ADMIN):
            pod = self.pod_repository.get_pod_by_id(pod_id)
        else:
            pod = self.pod_repository.get_pod_by_id(pod_id, user_id=user.id)

        if pod is None:
            raise ItemOwnershipException()

        return pod

    async def create_pod(self, pod_schema: PodSchemaIn, images: list[UploadFile], user: User) -> POD:
        """
        Creates a new pod, based on the provided PodSchemaIn.
        :param pod_schema: PodSchema of the new pod
        :param images: Images that should be associated with the pod
        :param user: Owner of the new pod
        :return: Newly created POD
        :raises ItemNotFoundException: If the user is not allowed to access the pod or mission (mission not found)
        """
        mission = self.mission_repository.get_mission_by_id(pod_schema.mission_id, user_id=user.id)
        if mission is None:
            raise ItemNotFoundException()

        pod_images = await self._create_pod_images(images)

        try:
            pod = POD.from_dict(pod_schema.model_dump(), exclude=["location"])
            pod.user_id = user.id
            pod.location = f"POINT({pod_schema.location[0]} {pod_schema.location[1]})"
            pod.images = pod_images
            pod.status = PodStatus.PENDING  # New Pods are always in the status "PENDING"

            self.pod_repository.add_pod(pod)
            self.pod_repository.commit()

            return pod
        except Exception as exception:
            self.pod_repository.rollback()
            for image in pod_images: self.file_image_repository.delete_image(image.name)
            raise exception

    async def update_pod(self, pod_id: int, pod_schema: PodSchemaIn, images: list[UploadFile], user: User) -> POD:
        """
        Updates an existing pod, based on the provided PodSchemaIn
        :param pod_id: Pod id of the pod that should be updated
        :param pod_schema: PodSchema with the new values
        :param images: List of images that should be associated with the pod. (Old images get deleted)
        :param user: Owner of the pod
        :return: Updated pod model
        :raises ItemOwnershipException: If the pod is not found.
        :raises ItemNotFoundException: If the associated mission is not found.
        :raises ItemModificationForbiddenException: If the modification is not allowed due to the mission or pod status.
        """
        pod = self.get_pod(pod_id, user)
        self._pod_mission_check(pod, user)

        try:
            current_images = [*pod.images]
            images = await self._create_pod_images(images)

            self.pod_repository.update_pod(pod, PodSchemaBase(**pod_schema.model_dump()),
                                           location=f"POINT({pod_schema.location[0]} {pod_schema.location[1]})",
                                           images=images)

            self.pod_repository.commit()
            for image in current_images: self.file_image_repository.delete_image(image.name)

            return pod
        except Exception as exception:
            self.pod_repository.rollback()
            raise exception

    def update_pod_data(self, pod_id: int, pod_schema: PodSchemaUpdateDataIn, user: User) -> POD:
        """
        Updates an existing pod, based on the provided PodSchemaUpdateDataIn.
        Images do not get updated when calling this method.
        :param pod_id: Pod id of the pod that should be updated
        :param pod_schema: PodSchema with the new values
        :param user: Owner of the pod
        :return: Updated pod model
        :raises ItemOwnershipException: If the pod is not found.
        :raises ItemNotFoundException: If the associated mission is not found.
        :raises ItemModificationForbiddenException: If the modification is not allowed due to the mission or pod status.
        """
        pod = self.get_pod(pod_id, user)
        self._pod_mission_check(pod, user)

        try:
            self.pod_repository.update_pod(pod, PodSchemaBase(**pod_schema.model_dump()),
                                           location=f"POINT({pod_schema.location.lat} {pod_schema.location.lng})",
                                           status=pod_schema.status)
            self.pod_repository.commit()
            return pod
        except DatabaseException as exception:
            self.pod_repository.rollback()
            raise exception

    async def delete_pod(self, pod_id: int, user: User) -> None:
        """
        Delete an existing pod, based on the provided pod id.
        :param pod_id: Pod id of the pod that should be deleted
        :param user: Owner of the pod
        :raises: HTTPException, if the user is not allowed to delete the pod
        :raises ItemOwnershipException: If the pod is not found.
        :raises ItemNotFoundException: If the associated mission is not found.
        :raises ItemModificationForbiddenException: If the modification is not allowed due to the mission or pod status.
        """
        pod = self.get_pod(pod_id, user)
        self._pod_mission_check(pod, user)

        try:
            self.pod_repository.delete_pod(pod)
            self.pod_repository.commit()
            for image in pod.images: self.file_image_repository.delete_image(image.name)
        except Exception as exception:
            self.pod_repository.rollback()
            raise exception

    def find_pods(self, route_data: list[Coordinate]) -> list[POD]:
        """
        Finds pods that are close to or on the provided list of coordinates.
        :param route_data: List of coordinates
        :return: List of pods
        """
        coordinates = list(map(lambda data: (data.lat, data.lng), route_data))
        route = LineString(coordinates)
        return self.pod_repository.find_pods_on_line_string(route)

    def get_pod_image(self, image_id: int, user: User | None = None) -> PodImage:
        """
        Get a pod image based on the provided image id.
        If no user is provided, only images that are associated with a validated pod are returned.
        If the user is an admin, the image is always returned if it exists.
        Otherwise, it only returns an image, if it is validated or owned by the user.
        :param image_id: Image id
        :param user: Image owner
        :return: Pod Image
        :raises ItemNotFoundException: If the image is not found
        :raises ItemOwnershipException: If the user is not allowed to access the image
        """
        image: PodImage | None = self.pod_repository.get_pod_image_by_id(image_id)

        if image is None:
            raise ItemNotFoundException()

        if not user:
            if image.pod.status != PodStatus.VALIDATED:
                raise ItemOwnershipException()
        elif not user.has_role(Role.ADMIN) and image.pod.user_id != user.id:
            raise ItemOwnershipException()

        return image

    def get_pod_image_path(self, image: PodImage) -> str:
        """
        Get the relative path to the provided pod image on the file system.
        :param image: PodImage
        :return: Path string
        """
        return self.file_image_repository.get_image_path(image.name)

    @staticmethod
    def json_to_model(json_data: str) -> PodSchemaIn:
        """
        Converts a JSON string to a PodSchemaIn object
        :param json_data: JSON string
        :return: A PodSchemaIn object
        :raises InvalidModelException: If the JSON string does not match the expected format.
        """
        try:
            return PodSchemaIn.model_validate_json(json_data)
        except ValidationError as error:
            raise InvalidModelException(str(error))

    @staticmethod
    def extract_images_from_form(form_data: FormData) -> list[UploadFile]:
        """
        Extracts images from a form data object to a list of Upload Files.
        It searches for key in this format: "image_<index>".
        :param form_data: Form data object
        :return: List of Upload Files
        :raises FileCouldNotBeLoadedException: If at least one image could not be loaded
        """
        try:
            images: list[UploadFile] = []

            for index in range(1, 4):
                image = form_data.get(f"image_{index}", None)
                if image is None: break
                if isinstance(image, UploadFile): images.append(image)

            return images
        except:
            raise FileCouldNotBeLoadedException()

    def _pod_mission_check(self, pod: POD, user: User) -> None:
        """
        Checks if the pod mission exists and if modifications are allowed.
        The method raises an exception if one of the conditions does not allow modifications.
        For admins, no exceptions are raised and everything is approved.
        :param pod: The pod to check
        :param user: Accessing user
        :raises ItemNotFoundException: If the associated mission does not exist.
        :raises ItemModificationForbiddenException: If the mission or pod status do not allow modification.
        """
        if user.has_role(Role.ADMIN):
            return

        mission: Mission | None = self.mission_repository.get_mission_by_id(pod.mission_id)

        if not mission:
            raise ItemNotFoundException()

        if mission.status != MissionStatus.STARTED and pod.status != PodStatus.REQUESTED_CHANGES:
            raise ItemModificationForbiddenException()

    async def _create_pod_images(self, images: list[UploadFile]) -> list[PodImage]:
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
            await self.file_image_repository.save_image(image, pod_image.name)
            pod_images.append(pod_image)

        return pod_images
