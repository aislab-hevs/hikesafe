from fastapi import APIRouter, Depends, HTTPException, Response, Request
from sqlalchemy import func
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from configuration.database import get_db
from configuration.keycloak import get_user, is_admin_dependency
from models.route import Route
from models.user import User, Role, SavedRoute
from schemas.user import RoleAssignment

user_router = APIRouter()


@user_router.get("/save/")
async def get_saved_routes(db: Session = Depends(get_db), user: User = Depends(get_user)):
    try:
        routes = db.query(SavedRoute).filter(SavedRoute.user_id == user.id).all()
        return list(map(lambda saved: {**saved.route.to_json(), "date": saved.date}, routes))
    except SQLAlchemyError:
        raise HTTPException(status_code=500, detail="There was an error while getting saved routes")


@user_router.post("/save/{route_id}/", status_code=201)
async def save_route(route_id: int, db: Session = Depends(get_db), user: User = Depends(get_user)):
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


@user_router.delete("/save/{route_id}/", status_code=204)
async def delete_route(route_id: int, db: Session = Depends(get_db), user: User = Depends(get_user)):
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


@user_router.get("/role/", status_code=200)
async def get_user_role(request: Request, db: Session = Depends(get_db), user: User = Depends(get_user)):
    try:
        # update user with data from token
        user.firstname = request.user.firstname
        user.lastname = request.user.lastname
        user.email = request.user.email

        db.commit()
        return user.role.to_json()
    except SQLAlchemyError:
        return HTTPException(status_code=500, detail="There was an error while getting user role.")


@user_router.put("/manage/role/", status_code=200, dependencies=[Depends(is_admin_dependency)])
async def assign_role(assignment: RoleAssignment, db: Session = Depends(get_db)):
    user = db.query(User).filter_by(id=assignment.user_id).one_or_none()
    user.role_id = assignment.role_id
    db.commit()
