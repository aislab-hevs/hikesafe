from typing import List

from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse
from sqlalchemy import select
from sqlalchemy.exc import SQLAlchemyError

from configuration.database import DbDependency
from models import PodType
from schemas.general import IdNameSchema
from schemas.pod import PodSchemaOut
from schemas.route import Coordinates
from services.pod_service import PodService

pod_router = APIRouter()


@pod_router.post("/search/")
async def get_pods(route_data: List[Coordinates], db: DbDependency) -> list[PodSchemaOut]:
    """
    Find all pods that are near a provided route.
    The search radius is approximately 10 meters.
    """
    pods = PodService.find_pods(route_data, db)
    return [pod.to_json() for pod in pods]


@pod_router.get("/types/")
async def get_pod_types(db: DbDependency) -> list[IdNameSchema]:
    """
    Get all existing pod types.
    Type examples are "Path", "Stream" or "Stairs".
    Only some pods have a type, for pods without a type, "Other" can be used.
    """
    try:
        pod_types = db.scalars(select(PodType)).all()
        return [pod_type.to_json() for pod_type in pod_types]
    except SQLAlchemyError:
        raise HTTPException(status_code=500, detail="Something went wrong while getting the POD types.")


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
