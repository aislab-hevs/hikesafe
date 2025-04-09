import sqlalchemy.exc
from fastapi import APIRouter, Response, status
from fastapi.params import Depends
from sqlalchemy.orm import Session

from configuration.database import get_db
from schemas.routes import RouteSchema

data_import_router = APIRouter()


@data_import_router.put("/gpx")
async def import_gpx(route: RouteSchema, response: Response, db: Session = Depends(get_db)):
    try:
        db_route = route.to_db_model()
        db.add(db_route)
        db.commit()
    except sqlalchemy.exc.IntegrityError:
        response.status_code = status.HTTP_400_BAD_REQUEST
        return {'message': 'Name is already in use.'}
