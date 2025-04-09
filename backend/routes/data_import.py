import sqlalchemy.exc
from fastapi import APIRouter, Response, status, HTTPException
from fastapi.params import Depends
from sqlalchemy.orm import Session

from configuration.database import get_db
from schemas.routes import RouteSchema

data_import_router = APIRouter()


@data_import_router.put("/gpx", status_code=status.HTTP_201_CREATED)
async def import_gpx(route: RouteSchema, response: Response, db: Session = Depends(get_db)):
    try:
        db_route = route.to_db_model()
        db.add(db_route)
        db.commit()

        return {'message': 'Route has been successfully imported.'}
    except sqlalchemy.exc.IntegrityError:
        return HTTPException(status_code=400, detail='Route has been already imported')
