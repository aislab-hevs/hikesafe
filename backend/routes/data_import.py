from fastapi import APIRouter, HTTPException

from configuration.keycloak import AdminDependency
from dependencies import RouteServiceDependency
from exceptions import DatabaseException, IntegrityException
from schemas.route import RouteSchemaIn

data_import_router = APIRouter()


@data_import_router.put("/gpx", status_code=201, dependencies=[AdminDependency])
async def import_gpx(route: RouteSchemaIn, service: RouteServiceDependency):
    try:
        db_route = route.to_db_model()
        service.add_route(db_route)
        return {'message': 'Route has been successfully imported.'}
    except IntegrityException:
        raise HTTPException(status_code=400, detail='Route has been already imported')
    except DatabaseException:
        raise HTTPException(status_code=500, detail="Something went wrong while adding the route")
