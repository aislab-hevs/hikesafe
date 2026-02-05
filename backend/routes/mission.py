from typing import Annotated

from fastapi import APIRouter, Body

from configuration.database import DbDependency
from configuration.keycloak import UserDependency, AdminDependency
from models import Mission
from schemas.mission import MissionSchemaIn, MissionStatus, MissionSchemaOut
from services.mission_service import MissionService

mission_router = APIRouter()


@mission_router.get('/', response_model=list[MissionSchemaOut])
async def get_all_missions(session: DbDependency, detailed: bool = False, reference: bool = False):
    """
    Get all mission from the database. It is possible to include/exclude reference missions.
    The user can also decide, if they want to include the mission coordinates in the response.
    """
    missions: list[Mission] = MissionService.get_all_missions(session, reference)
    return [mission.to_json(detailed=detailed) for mission in missions]


@mission_router.get('/{mission_id}/', response_model=MissionSchemaOut)
async def get_mission_by_id(mission_id: int, session: DbDependency, detailed: bool = False):
    """
    Get a specific mission from the database.
    Users can decide, if they want to include the mission coordinates in the response.
    """
    mission: Mission = MissionService.get_mission_by_id(mission_id, session)
    return mission.to_json(detailed=detailed)


@mission_router.put('/', response_model=MissionSchemaOut, dependencies=[AdminDependency])
async def create_mission(mission: MissionSchemaIn, session: DbDependency, user: UserDependency):
    """
    Create a new mission.
    Only admins can create new missions.
    """
    return MissionService.create_mission(mission, session, user).to_json()


@mission_router.post('/{mission_id}/', response_model=MissionSchemaOut, dependencies=[AdminDependency])
async def update_mission(mission_id: int, updated_mission: MissionSchemaIn, db: DbDependency):
    """
    Update an existing mission.
    Only admins can update missions.
    """
    return MissionService.update_mission(mission_id, updated_mission, db).to_json()


@mission_router.delete('/{mission_id}/', status_code=204, dependencies=[AdminDependency])
async def delete_mission(mission_id: int, session: DbDependency):
    """
    Delete an existing mission.
    Only admins can delete missions.
    """
    MissionService.delete_mission(mission_id, session)


@mission_router.post('/{mission_id}/status/', status_code=204)
async def update_mission_status(mission_id: int, status: Annotated[MissionStatus, Body(embed=True)],
                                session: DbDependency, user: UserDependency):
    MissionService.update_mission_status(mission_id, status, session, user)
