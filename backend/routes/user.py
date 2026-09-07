from fastapi import APIRouter, HTTPException, Request

from configuration.keycloak import AdminDependency, UserDependency
from dependencies import UserServiceDependency
from exceptions import DatabaseException, ItemNotFoundException
from schemas.user import RoleAssignment, UserOut

user_router = APIRouter()


@user_router.get("/", response_model=list[UserOut], dependencies=[AdminDependency])
async def get_all_users(service: UserServiceDependency):
    """
    Get a list of all users from the database.
    This can only be done by an admin user.
    """
    try:
        return service.get_all_users()
    except DatabaseException:
        raise HTTPException(status_code=500, detail="Something went wrong while getting users.")


@user_router.get("/role/", response_model=UserOut)
async def get_user_role(request: Request, user: UserDependency, service: UserServiceDependency):
    """
    Get the role of the current user and update the user data based on the provided token.
    This is done once the user logs in.
    """
    try:
        service.update_user(user, firstname=request.user.firstname, lastname=request.user.lastname,
                            email=request.user.email)
        return user
    except DatabaseException:
        raise HTTPException(status_code=500, detail="Something went wrong while getting the user role.")


@user_router.put("/manage/role/", status_code=204, dependencies=[AdminDependency])
async def assign_role(assignment: RoleAssignment, user: UserDependency, service: UserServiceDependency):
    """
    Assign a role to a specified users.
    This can only be done by an admin user.
    Admins can not remove their own admin status.
    """
    try:
        if user.id == assignment.user_id:
            raise HTTPException(status_code=403, detail="User can not assign its own role")

        service.assign_role(assignment.user_id, assignment.role)
    except ItemNotFoundException:
        raise HTTPException(status_code=404, detail="User not found.")
    except DatabaseException:
        raise HTTPException(status_code=500, detail="Something went wrong while assigning the role.")
