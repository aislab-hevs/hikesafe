from fastapi import APIRouter, Response
from starlette.responses import FileResponse

from configuration.database import DbDependency
from configuration.keycloak import UserDependency
from dependencies import FormBodyWithLargeLimits
from schemas.pod import PodSchemaOut
from services.pod_service import PodService

private_pod_router = APIRouter()


@private_pod_router.post("/")
async def add_pod(form_data: FormBodyWithLargeLimits, user: UserDependency, db: DbDependency) -> PodSchemaOut:
    """
    Add a pod to the database
    """
    pod_schema = PodService.json_to_model(form_data.get("pod", None))
    images = PodService.extract_images_from_form(form_data)
    pod = await PodService.create_pod(pod_schema, images, db, user)

    return pod.to_json()


@private_pod_router.post("/{pod_id}/")
async def update_pod(pod_id: int, form_data: FormBodyWithLargeLimits, user: UserDependency,
                     db: DbDependency) -> PodSchemaOut:
    """
    Update an existing pod.
    """
    pod_schema = PodService.json_to_model(form_data.get("pod", None))
    images = PodService.extract_images_from_form(form_data)
    pod = await PodService.update_pod(pod_id, pod_schema, images, db, user)
    return pod.to_json()


@private_pod_router.delete("/{pod_id}/", status_code=204)
async def remove_pod(pod_id: int, user: UserDependency, db: DbDependency):
    """
    Remove a pod from the database
    Only the creator (or admin) can delete their pod
    """
    await PodService.delete_pod(pod_id, db, user)
    return Response(status_code=204)


@private_pod_router.get("/image/{image_id}/", response_class=FileResponse)
async def get_pod_image(image_id: int, user: UserDependency, db: DbDependency):
    """
    Get a specific pod image.
    Only images that are owned by the user (or admin) can be queried.
    """
    image = PodService.get_pod_image(image_id, db, user=user)
    return f'./data/{image.name}'
