from fastapi import APIRouter, Response
from starlette.responses import FileResponse

from configuration.database import DbDependency
from configuration.keycloak import UserDependency, AdminDependency
from dependencies import FormBodyWithLargeLimits
from schemas.pod import PodSchemaOut, PodSchemaUpdateDataIn, PodQuerySchema, PodQueryResultSchema
from services.pod_service import PodService

private_pod_router = APIRouter()


@private_pod_router.post("/filter/", response_model=PodQueryResultSchema, dependencies=[AdminDependency])
def get_all_pods(pod_query: PodQuerySchema, session: DbDependency):
    """
    Get all pods using pagination and filters.
    """
    pods, total = PodService.get_all_pods(pod_query, session)
    return PodQueryResultSchema(items=[pod.to_json() for pod in pods], total=total)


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


@private_pod_router.post("/{pod_id}/data/")
def update_pod_data(pod_id: int, pod_in: PodSchemaUpdateDataIn, user: UserDependency, db: DbDependency):
    """
    Update the data of an existing pod, without modifying the images.
    """
    pod = PodService.update_pod_data(pod_id, pod_in, db, user)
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
