from fastapi import APIRouter, status, HTTPException
from sqlalchemy.exc import IntegrityError

from configuration.database import DbDependency
from schemas.route import RouteSchemaIn

data_import_router = APIRouter()


@data_import_router.put("/gpx", status_code=status.HTTP_201_CREATED)
async def import_gpx(route: RouteSchemaIn, db: DbDependency):
    try:
        db_route = route.to_db_model()
        db.add(db_route)
        db.commit()

        return {'message': 'Route has been successfully imported.'}
    except IntegrityError:
        raise HTTPException(status_code=400, detail='Route has been already imported')
