from typing import Dict, Any

from fastapi import Depends, Request
from fastapi_keycloak_middleware import KeycloakConfiguration, setup_keycloak_middleware
from sqlalchemy.orm import Session

from configuration.database import get_db
from configuration.settings import settings
from models.users import User

keycloak_config = KeycloakConfiguration(
    url=settings.KEYCLOAK_HOST,
    realm=settings.KEYCLOAK_REALM,
    client_id=settings.KEYCLOAK_CLIENT,
    client_secret=settings.KEYCLOAK_CLIENT_SECRET,
)


async def map_user(userinfo: Dict[str, Any]) -> User:
    user = User()

    user.uuid = userinfo["sub"]
    user.firstname = userinfo["given_name"]
    user.lastname = userinfo["family_name"]
    user.email = userinfo["email"]

    return user


def add_keycloak_middleware(app):
    setup_keycloak_middleware(app, keycloak_config, user_mapper=map_user, exclude_patterns=['/public/*'])


async def get_user(request: Request, db: Session = Depends(get_db)) -> User:
    user = db.query(User).filter(User.uuid == request.user.uuid).one_or_none()

    if user is None:
        user = request.user
        db.add(user)
        db.commit()

    return user
