from configuration.database import DbDependency
from repositories.file_image import FileImageRepository
from repositories.mission import MissionRepository
from repositories.pod import PodRepository
from repositories.route import RouteRepository
from repositories.user import UserRepository
from services.mission_service import MissionService
from services.pod_service import PodService
from services.route_service import RouteService
from services.user_service import UserService


def mission_service_factory(session: DbDependency) -> MissionService:
    return MissionService(
        repository=MissionRepository(session)
    )


def pod_service_factory(session: DbDependency) -> PodService:
    return PodService(
        pod_repository=PodRepository(session),
        mission_repository=MissionRepository(session),
        file_image_repository=FileImageRepository()
    )


def route_service_factory(session: DbDependency) -> RouteService:
    return RouteService(
        route_repository=RouteRepository(session),
        pod_repository=PodRepository(session)
    )


def user_service_factory(session: DbDependency) -> UserService:
    return UserService(
        repository=UserRepository(session)
    )
