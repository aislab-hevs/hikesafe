from fastapi import APIRouter, HTTPException
from starlette.formparsers import MultiPartException
from starlette.responses import FileResponse

from configuration.keycloak import UserDependency, AdminDependency
from dependencies import FormBodyWithLargeLimits, PodServiceDependency
from exceptions import DatabaseException, ItemOwnershipException, ItemNotFoundException, \
    ItemModificationForbiddenException, InvalidModelException, FileCouldNotBeLoadedException
from schemas.pod import PodSchemaOut, PodSchemaUpdateDataIn, PodQuerySchema, PodQueryResultSchema
from services.pod_service import PodService

private_pod_router = APIRouter()


@private_pod_router.post("/filter/", response_model=PodQueryResultSchema, dependencies=[AdminDependency])
def get_all_pods(pod_query: PodQuerySchema, service: PodServiceDependency):
    """
    Get all pods using pagination and filters.
    """
    try:
        pods, total = service.get_all_pods(pod_query)
        return PodQueryResultSchema(items=[pod.to_json() for pod in pods], total=total)
    except DatabaseException:
        raise HTTPException(status_code=500, detail="Something went wrong while getting all pods.")


@private_pod_router.post("/", response_model=PodSchemaOut)
async def add_pod(form_data: FormBodyWithLargeLimits, user: UserDependency, service: PodServiceDependency):
    """
    Add a pod to the database
    """
    try:
        pod_schema = PodService.json_to_model(form_data.get("pod", None))
        images = PodService.extract_images_from_form(form_data)
        if len(images) == 0:
            raise HTTPException(status_code=400, detail="At leaset one image is required")

        pod = await service.create_pod(pod_schema, images, user)
        return pod.to_json()
    except MultiPartException:
        raise HTTPException(status_code=400, detail="Image too large (limited to 10mb)")
    except ItemOwnershipException:
        raise HTTPException(status_code=404, detail="Mission does not exist")
    except InvalidModelException as exception:
        raise HTTPException(status_code=422, detail=str(exception))
    except FileCouldNotBeLoadedException:
        raise HTTPException(status_code=500, detail="Images could not be loaded")
    except DatabaseException:
        raise HTTPException(status_code=500, detail="Something went wrong while creating the pod.")


@private_pod_router.post("/{pod_id}/", response_model=PodSchemaOut)
async def update_pod(pod_id: int, form_data: FormBodyWithLargeLimits, user: UserDependency,
                     service: PodServiceDependency):
    """
    Update an existing pod.
    """
    try:
        pod_schema = PodService.json_to_model(form_data.get("pod", None))
        images = PodService.extract_images_from_form(form_data)
        if len(images) == 0:
            raise HTTPException(status_code=400, detail="At leaset one image is required")

        pod = await service.update_pod(pod_id, pod_schema, images, user)
        return pod.to_json()
    except MultiPartException:
        raise HTTPException(status_code=400, detail="Image too large (limited to 10mb)")
    except ItemModificationForbiddenException:
        raise HTTPException(status_code=403, detail="Pod can not be modified in the current state")
    except ItemOwnershipException:
        raise HTTPException(status_code=404, detail="Pod does not exist")
    except ItemNotFoundException:
        raise HTTPException(status_code=404, detail="Associated mission not found")
    except InvalidModelException as exception:
        raise HTTPException(status_code=422, detail=str(exception))
    except FileCouldNotBeLoadedException:
        raise HTTPException(status_code=500, detail="Images could not be loaded")
    except DatabaseException:
        raise HTTPException(status_code=500, detail="Something went wrong while updating the pod.")


@private_pod_router.post("/{pod_id}/data/", response_model=PodSchemaOut)
def update_pod_data(pod_id: int, pod_in: PodSchemaUpdateDataIn, user: UserDependency, service: PodServiceDependency):
    """
    Update the data of an existing pod, without modifying the images.
    """
    try:
        pod = service.update_pod_data(pod_id, pod_in, user)
        return pod.to_json()
    except ItemModificationForbiddenException:
        raise HTTPException(status_code=403, detail="Pod can not be modified in the current state")
    except ItemOwnershipException:
        raise HTTPException(status_code=404, detail="Pod does not exist")
    except ItemNotFoundException:
        raise HTTPException(status_code=404, detail="Associated mission not found")
    except DatabaseException:
        raise HTTPException(status_code=500, detail="Something went wrong while updating the pod.")


@private_pod_router.delete("/{pod_id}/", status_code=204)
async def remove_pod(pod_id: int, user: UserDependency, service: PodServiceDependency):
    """
    Remove a pod from the database
    Only the creator (or admin) can delete their pod
    """
    try:
        await service.delete_pod(pod_id, user)
    except ItemModificationForbiddenException:
        raise HTTPException(status_code=403, detail="Pod can not be modified in the current state")
    except ItemOwnershipException:
        raise HTTPException(status_code=404, detail="Pod does not exist")
    except ItemNotFoundException:
        raise HTTPException(status_code=404, detail="Associated mission not found")
    except DatabaseException:
        raise HTTPException(status_code=500, detail="Something went wrong while updating the pod.")


@private_pod_router.get("/image/{image_id}/", response_class=FileResponse)
async def get_pod_image(image_id: int, user: UserDependency, service: PodServiceDependency):
    """
    Get a specific pod image.
    Only images that are owned by the user (or admin) can be queried.
    """
    try:
        image = service.get_pod_image(image_id, user=user)
        return service.get_pod_image_path(image)
    except ItemOwnershipException:
        raise HTTPException(status_code=403, detail="not authorized")
    except ItemNotFoundException:
        raise HTTPException(status_code=404, detail="POD image not found")
    except DatabaseException:
        raise HTTPException(status_code=500, detail="Something went wrong while getting the POD image.")
