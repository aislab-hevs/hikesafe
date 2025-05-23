from fastapi import APIRouter, Depends, HTTPException, Response
from geoalchemy2.shape import to_shape, from_shape
from sqlalchemy import func
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from configuration.database import get_db
from configuration.keycloak import get_user
from models.pod import POD
from models.route import Route, SavedRoute
from models.user import User

route_router = APIRouter()


@route_router.get('/')
async def get_all_routes(detailed: bool = False, db: Session = Depends(get_db)):
    try:
        routes = db.query(Route).all()
        return [route.to_json(detailed=detailed) for route in routes]
    except SQLAlchemyError:
        raise HTTPException(status_code=500, detail='Something went wrong while retrieving routes')


@route_router.get('/{route_id:int}/')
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
    except SQLAlchemyError:
        raise HTTPException(status_code=500,
                            detail=f'Something went wrong while retrieving the route with ID {route_id}')


@route_router.get("/save/")
async def get_saved_routes(db: Session = Depends(get_db), user: User = Depends(get_user)):
    try:
        routes = db.query(SavedRoute).filter(SavedRoute.user_id == user.id).all()
        return list(map(lambda saved: {**saved.route.to_json(), "date": saved.date}, routes))
    except SQLAlchemyError:
        raise HTTPException(status_code=500, detail="There was an error while getting saved routes")


@route_router.post("/save/{route_id:int}/", status_code=201)
async def add_saved_route(route_id: int, db: Session = Depends(get_db), user: User = Depends(get_user)):
    try:
        route = db.query(Route).filter(Route.id == route_id).one_or_none()
        if not route:
            raise HTTPException(status_code=404, detail="Route not found")

        saved = db.query(SavedRoute).filter(SavedRoute.route_id == route_id,
                                            SavedRoute.user_id == user.id).one_or_none()

        if saved:
            saved.date = func.now()
            code = 200
        else:
            saved = SavedRoute(route=route, user_id=user.id)
            db.add(saved)
            code = 201

        db.commit()
        return Response(status_code=code)
    except SQLAlchemyError:
        raise HTTPException(status_code=500, detail="There was an error while saving the route.")


@route_router.delete("/save/{route_id:int}/", status_code=204)
async def remove_saved_route(route_id: int, db: Session = Depends(get_db), user: User = Depends(get_user)):
    try:
        saved_route = db.query(SavedRoute).filter(SavedRoute.route_id == route_id,
                                                  SavedRoute.user_id == user.id).one_or_none()
        if not saved_route:
            raise HTTPException(status_code=404, detail="Route not found")
        db.delete(saved_route)
        db.commit()
        return Response(status_code=204)
    except SQLAlchemyError:
        raise HTTPException(status_code=500, detail="There was an error while deleting route.")
