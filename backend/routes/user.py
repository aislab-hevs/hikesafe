from fastapi import APIRouter, Depends, HTTPException, Request, Response
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from configuration.database import get_db
from configuration.keycloak import get_user, is_admin_dependency
from models.user import User
from schemas.user import RoleAssignment

user_router = APIRouter()


@user_router.get("/", status_code=200, dependencies=[Depends(is_admin_dependency)])
async def get_all_users(db: Session = Depends(get_db)):
    """
    Get a list of all users from the database.
    This can only be done by an admin user.
    """
    users = db.query(User).all()
    return [user.to_json() for user in users]


@user_router.get("/role/", status_code=200)
async def get_user_role(request: Request, db: Session = Depends(get_db), user: User = Depends(get_user)):
    """
    Get the role of the current user and update the user data based on the provided token.
    This is done once the user logs in.
    """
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
    """
    Assign a role to a specified users.
    This can only be done by an admin user.
    """
    try:
        user = db.query(User).filter_by(id=assignment.user_id).one_or_none()
        user.role_id = assignment.role_id
        db.commit()
        return Response(status_code=200)
    except SQLAlchemyError:
        return HTTPException(status_code=500, detail="There was an error while assigning the role.")
