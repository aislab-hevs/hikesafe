from typing import List

from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse

from dependencies import PodServiceDependency
from exceptions import DatabaseException, ItemOwnershipException, ItemNotFoundException
from schemas.pod import PodSchemaOut
from schemas.route import Coordinate

pod_router = APIRouter()


@pod_router.post("/search/")
async def get_pods(route_data: List[Coordinate], service: PodServiceDependency) -> list[PodSchemaOut]:
    """
    Find all pods that are near a provided route.
    The search radius is approximately 10 meters.
    """
    try:
        pods = service.find_pods(route_data)
        return [pod.to_json() for pod in pods]
    except DatabaseException:
        raise HTTPException(status_code=500, detail="Something went wrong while searching pods")


@pod_router.get("/{pod_id}/")
async def get_pod(pod_id: int, service: PodServiceDependency) -> PodSchemaOut:
    """
    Get a specific pod.
    The images are not included in the response, they need to be queried separately.
    """
    try:
        pod = service.get_pod(pod_id)
        return pod.to_json()
    except ItemOwnershipException:
        raise HTTPException(status_code=404, detail="Pod does not exist")
    except DatabaseException:
        raise HTTPException(status_code=500, detail="Something went wrong while getting the POD.")


@pod_router.get("/image/{image_id}/", response_class=FileResponse)
async def get_pod_image(image_id: int, service: PodServiceDependency):
    """
    Get a specific pod image.
    Only images from validated PODs can be queried.
    """
    try:
        image = service.get_pod_image(image_id)
        return service.get_pod_image_path(image)
    except ItemOwnershipException:
        raise HTTPException(status_code=403, detail="not authorized")
    except ItemNotFoundException:
        raise HTTPException(status_code=404, detail="POD image not found")
    except DatabaseException:
        raise HTTPException(status_code=500, detail="Something went wrong while getting the POD image.")
