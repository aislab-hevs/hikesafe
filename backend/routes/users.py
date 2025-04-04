from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from configuration.database import get_db
from configuration.keycloak import get_user
from models.users import User

user_router = APIRouter()


@user_router.get("/")
async def hello(db: Session = Depends(get_db), user: User = Depends(get_user)):
    return {"message": "Hello!"}
