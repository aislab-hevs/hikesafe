from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from configuration.database import get_db
from models.users import User

user_router = APIRouter()


@user_router.get("/")
async def hello(db: Session = Depends(get_db)):
    user = User(firstname='test', lastname='test', email='test', uuid='test')
    db.add(user)
    db.commit()
    return {"message": f"Hello!"}
