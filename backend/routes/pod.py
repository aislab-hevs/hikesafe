from typing import List

from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import FileResponse
from geoalchemy2.shape import from_shape
from shapely.geometry.linestring import LineString
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from configuration.database import get_db
from models.pod import POD, PodImage, PodType
from schemas.route import Coordinates

# All POD endpoints are public
pod_router = APIRouter()


@pod_router.post("/search/")
async def get_pods(route_data: List[Coordinates], db: Session = Depends(get_db)):
    """
    Find all pods that are near a provided route.
    The search radius is approximately 10 meters.
    """
    coordinates = list(map(lambda data: (data.lat, data.lng), route_data))
    route = LineString(coordinates)

    # Use the PostGis ST_DWithing method to find the pods.
    # The radius 0.00009 is approximately 10 meters
    pods = db.query(POD).filter(POD.location.ST_DWithin(from_shape(route, srid=4326), 0.00009)).all()
    return [pod.to_json() for pod in pods]


@pod_router.get("/types/")
async def get_pod_types(db: Session = Depends(get_db)):
    """
    Get all existing pod types.
    Type examples are "Path", "Stream" or "Stairs".
    Only some pods have a type, for pods without a type, "Other" can be used.
    """
    try:
        pod_types = db.query(PodType).all()
        return [pod_type.to_json() for pod_type in pod_types]
    except SQLAlchemyError:
        raise HTTPException(status_code=500, detail="Something went wrong while getting the POD types.")


@pod_router.get("/{pod_id}/")
async def get_pod(pod_id: int, db: Session = Depends(get_db)):
    """
    Get a specific pod.
    The images are not included in the response, they need to be queried separately.
    """
    try:
        pod = db.query(POD).filter(POD.id == pod_id).one_or_none()
        if pod is None:
            raise HTTPException(status_code=404, detail="POD not found")
        return pod.to_json()
    except SQLAlchemyError:
        raise HTTPException(status_code=500, detail="Something went wrong while getting the POD.")


@pod_router.get("/image/{image_id}/", response_class=FileResponse)
async def get_pod_image(image_id: int, db: Session = Depends(get_db)):
    """
    Get a specific pod image.
    """
    try:
        image = db.query(PodImage).filter(PodImage.id == image_id).one_or_none()
        if image is None:
            raise HTTPException(status_code=404, detail="POD not found")
        return f'./data/{image.name}'
    except SQLAlchemyError:
        raise HTTPException(status_code=500, detail="Something went wrong while getting the POD image.")
