from typing import Dict, Any, Annotated

from fastapi import Depends, Request, HTTPException
from fastapi_keycloak_middleware import KeycloakConfiguration, setup_keycloak_middleware
from sqlalchemy.orm import Session

from configuration.database import get_db
from configuration.settings import settings
from models import User
from schemas.user import RoleEnum

keycloak_config = KeycloakConfiguration(
    url=settings.KEYCLOAK_HOST,
    realm=settings.KEYCLOAK_REALM,
    client_id=settings.KEYCLOAK_CLIENT,
    client_secret=settings.KEYCLOAK_CLIENT_SECRET,
)

# List of endpoints, that can be accessed without authentication
public_endpoints = [
    '/docs',
    '/openapi.json',
    '/public/*$',
    '/pod/public*',
    '/routes[/]?$',
    '/routes/[0-9]+[/]?$'
]


# Used to map a user from the token to the HikeSafe user format
async def map_user(userinfo: Dict[str, Any]) -> User:
    user = User()

    user.uuid = userinfo["sub"]
    user.firstname = userinfo["given_name"]
    user.lastname = userinfo["family_name"]
    user.email = userinfo["email"]

    return user


def add_keycloak_middleware(app):
    setup_keycloak_middleware(app, keycloak_config, user_mapper=map_user, exclude_patterns=public_endpoints)


# Can be used as a dependency on endpoints to get the current user
async def get_user(request: Request, db: Session = Depends(get_db)) -> User:
    user = db.query(User).filter(User.uuid == request.user.uuid).one_or_none()

    # If the user is not found on the db, save it
    if user is None:
        user = request.user
        db.add(user)
        db.commit()

    return user


# Used in the decorator as a dependency
def is_admin_dependency(user: User = Depends(get_user)) -> bool:
    if user.role_id == RoleEnum.Admin:
        return True
    raise HTTPException(status_code=403, detail="Not authorized")


UserDependency = Annotated[User, Depends(get_user)]
