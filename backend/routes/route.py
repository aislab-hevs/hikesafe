from fastapi import APIRouter, Depends, HTTPException
from geoalchemy2.shape import to_shape, from_shape
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from configuration.database import get_db
from models.route import Route
from models.pod import POD

route_router = APIRouter()


@route_router.get('/')
async def get_all_routes(detailed: bool = False, db: Session = Depends(get_db)):
    try:
        routes = db.query(Route).all()
        return [route.to_json(detailed=detailed) for route in routes]
    except SQLAlchemyError:
        raise HTTPException(status_code=500, detail='Something went wrong while retrieving routes')


@route_router.get('/{route_id}/')
async def get_route_by_id(route_id: int, detailed: bool = False, db: Session = Depends(get_db)):
    try:
        route = db.query(Route).filter(Route.id == route_id).one_or_none()

        if route is None:
            raise HTTPException(status_code=404, detail='Route not found')

        route_dict = route.to_json(detailed=detailed)
        if detailed:
            linestring = to_shape(route.points)
            pods = db.query(POD).filter(POD.location.ST_DWithin(from_shape(linestring, srid=4326), 0.00009)).all()
            route_dict['pods'] = [pod.to_json() for pod in pods]
        
        return route_dict
    except SQLAlchemyError as e:
        print(e)
        raise HTTPException(status_code=500,
                            detail=f'Something went wrong while retrieving the route with ID {route_id}')
