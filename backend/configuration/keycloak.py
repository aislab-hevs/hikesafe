from typing import Dict, Any

from fastapi import Depends, Request, HTTPException
from fastapi_keycloak_middleware import KeycloakConfiguration, setup_keycloak_middleware
from sqlalchemy.orm import Session

from configuration.database import get_db
from configuration.settings import settings
from models.user import User
from schemas.user import RoleEnum

keycloak_config = KeycloakConfiguration(
    url=settings.KEYCLOAK_HOST,
    realm=settings.KEYCLOAK_REALM,
    client_id=settings.KEYCLOAK_CLIENT,
    client_secret=settings.KEYCLOAK_CLIENT_SECRET,
)

public_endpoints = [
    '/public/*',
    '/pod/image/[0-9]+[/]?',
    '/pod/search[/]?',
    '/pod/types[/]?',
    '/pod/[0-9]+[/]?',
    '/routes[/]?',
    '/routes/[0-9]+[/]?'
]


async def map_user(userinfo: Dict[str, Any]) -> User:
    user = User()

    user.uuid = userinfo["sub"]
    user.firstname = userinfo["given_name"]
    user.lastname = userinfo["family_name"]
    user.email = userinfo["email"]

    return user


def add_keycloak_middleware(app):
    setup_keycloak_middleware(app, keycloak_config, user_mapper=map_user, exclude_patterns=public_endpoints)


async def get_user(request: Request, db: Session = Depends(get_db)) -> User:
    user = db.query(User).filter(User.uuid == request.user.uuid).one_or_none()

    if user is None:
        user = request.user
        db.add(user)
        db.commit()

    return user


# Used in the decorator as a dependency
def is_admin_dependency(user: User = Depends(get_user)) -> bool:
    print(user.role_id)
    if user.role_id == RoleEnum.Admin:
        return True
    raise HTTPException(status_code=403, detail="Not authorized")
