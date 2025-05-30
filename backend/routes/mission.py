from fastapi import APIRouter, Depends, HTTPException
from shapely.geometry.linestring import LineString
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from configuration.database import get_db
from configuration.keycloak import get_user, is_admin_dependency
from models.mission import Mission, Segment
from models.user import User
from schemas.mission import MissionSchema, MissionStatus

mission_router = APIRouter()


@mission_router.get('/')
async def get_all_missions(detailed: bool = False, reference: bool = False, db: Session = Depends(get_db)):
    """
    Get all mission from the database. It is possible to include/exclude reference missions.
    The user can also decide, if they want to include the mission coordinates in the response.
    """
    try:
        missions = db.query(Mission).filter_by(reference=reference).all()
        return [mission.to_json(detailed=detailed) for mission in missions]
    except SQLAlchemyError:
        return HTTPException(status_code=500, detail="Something went wrong while retrieving missions")


@mission_router.get('/{mission_id:int}', summary='Get Mission by Id')
async def get_mission_by_id(mission_id: int, detailed: bool = False, db: Session = Depends(get_db)):
    """
    Get a specific mission from the database.
    Users can decide, if they want to include the mission coordinates in the response.
    """
    try:
        mission = db.query(Mission).filter_by(id=mission_id).one_or_none()
        if not mission:
            raise HTTPException(status_code=404, detail="Mission not found")
        return mission.to_json(detailed=detailed)
    except SQLAlchemyError:
        return HTTPException(status_code=500, detail="Something went wrong while retrieving mission")


@mission_router.put('/', dependencies=[Depends(is_admin_dependency)], response_model=MissionSchema)
async def create_mission(mission: MissionSchema, db: Session = Depends(get_db), user: User = Depends(get_user)):
    """
    Create a new mission.
    Only admins can create new missions.
    """
    try:
        segments = []
        for segment in mission.segments:
            # Check for each segment, if it was already saved in the db, otherwise save it
            db_segment = db.query(Segment).filter_by(swisstopo_id=segment.id).one_or_none()
            if not db_segment:
                db_segment = Segment(swisstopo_id=segment.id, points=LineString(segment.coordinates).wkt)
                db.add(db_segment)
            segments.append(db_segment)

        # All new missions start in the TO_DO state
        new_mission = Mission(
            user_id=mission.user_id,
            creator_id=user.id,
            due_date=mission.due_date,
            reference=mission.reference,
            name=mission.name,
            segments=segments,
            status=MissionStatus.TO_DO
        )
        db.add(new_mission)
        db.commit()

        return new_mission.to_json()
    except SQLAlchemyError:
        return HTTPException(status_code=500, detail="Something went wrong while creating the mission")
