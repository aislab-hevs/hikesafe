from typing import Annotated

from fastapi import APIRouter, Body, HTTPException

from configuration.keycloak import UserDependency, AdminDependency
from dependencies import MissionServiceDependency
from exceptions import ItemNotFoundException, DatabaseException, ItemModificationForbiddenException
from models import Mission
from schemas.mission import MissionSchemaIn, MissionStatus, MissionSchemaOut

mission_router = APIRouter()


@mission_router.get('/', response_model=list[MissionSchemaOut])
async def get_all_missions(service: MissionServiceDependency, detailed: bool = False, reference: bool = False):
    """
    Get all mission from the database. It is possible to include/exclude reference missions.
    The user can also decide, if they want to include the mission coordinates in the response.
    """
    try:
        missions: list[Mission] = service.get_all_missions(reference)
        return [mission.to_json(detailed=detailed) for mission in missions]
    except DatabaseException:
        raise HTTPException(status_code=500, detail="Something went wrong while getting the missions")


@mission_router.get('/{mission_id}/', response_model=MissionSchemaOut)
async def get_mission_by_id(mission_id: int, service: MissionServiceDependency, detailed: bool = False):
    """
    Get a specific mission from the database.
    Users can decide, if they want to include the mission coordinates in the response.
    """
    try:
        mission: Mission = service.get_mission_by_id(mission_id)
        return mission.to_json(detailed=detailed)
    except ItemNotFoundException:
        raise HTTPException(status_code=404, detail="Mission not found")
    except DatabaseException:
        raise HTTPException(status_code=500, detail="Something went wrong while getting the mission")


@mission_router.put('/', response_model=MissionSchemaOut, dependencies=[AdminDependency])
async def create_mission(mission: MissionSchemaIn, service: MissionServiceDependency, user: UserDependency):
    """
    Create a new mission.
    Only admins can create new missions.
    """
    try:
        return service.create_mission(mission, user).to_json()
    except DatabaseException:
        raise HTTPException(status_code=500, detail="Something went wrong while creating the mission")


@mission_router.post('/{mission_id}/', response_model=MissionSchemaOut, dependencies=[AdminDependency])
async def update_mission(mission_id: int, updated_mission: MissionSchemaIn, service: MissionServiceDependency):
    """
    Update an existing mission.
    Only admins can update missions.
    """
    try:
        return service.update_mission(mission_id, updated_mission).to_json()
    except ItemModificationForbiddenException:
        raise HTTPException(status_code=400, detail="Started missions can not be modified")
    except ItemNotFoundException:
        raise HTTPException(status_code=404, detail="Mission not found")
    except DatabaseException:
        raise HTTPException(status_code=500, detail="Something went wrong while updating the mission")


@mission_router.delete('/{mission_id}/', status_code=204, dependencies=[AdminDependency])
async def delete_mission(mission_id: int, service: MissionServiceDependency):
    """
    Delete an existing mission.
    Only admins can delete missions.
    """
    try:
        service.delete_mission(mission_id)
    except ItemNotFoundException:
        raise HTTPException(status_code=404, detail="Mission not found")
    except DatabaseException:
        raise HTTPException(status_code=500, detail="Something went wrong while deleting the mission")


@mission_router.post('/{mission_id}/status/', status_code=204)
async def update_mission_status(mission_id: int, status: Annotated[MissionStatus, Body(embed=True)],
                                service: MissionServiceDependency, user: UserDependency):
    try:
        service.update_mission_status(mission_id, status, user)
    except ItemModificationForbiddenException:
        raise HTTPException(status_code=400, detail="Forbidden mission status")
    except ItemNotFoundException:
        raise HTTPException(status_code=404, detail="Mission not found")
    except DatabaseException:
        raise HTTPException(status_code=500, detail="Something went wrong while updating the mission status")
