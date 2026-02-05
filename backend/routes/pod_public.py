from typing import List

from fastapi import APIRouter
from fastapi.responses import FileResponse

from configuration.database import DbDependency
from schemas.pod import PodSchemaOut
from schemas.route import Coordinate
from services.pod_service import PodService

pod_router = APIRouter()


@pod_router.post("/search/")
async def get_pods(route_data: List[Coordinate], db: DbDependency) -> list[PodSchemaOut]:
    """
    Find all pods that are near a provided route.
    The search radius is approximately 10 meters.
    """
    pods = PodService.find_pods(route_data, db)
    return [pod.to_json() for pod in pods]


@pod_router.get("/{pod_id}/")
async def get_pod(pod_id: int, db: DbDependency) -> PodSchemaOut:
    """
    Get a specific pod.
    The images are not included in the response, they need to be queried separately.
    """
    pod = PodService.get_pod(pod_id, db)
    return pod.to_json()


@pod_router.get("/image/{image_id}/", response_class=FileResponse)
async def get_pod_image(image_id: int, db: DbDependency):
    """
    Get a specific pod image.
    Only images from validated PODs can be queried.
    """
    image = PodService.get_pod_image(image_id, db)
    return f'./data/{image.name}'
