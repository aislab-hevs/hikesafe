from fastapi import APIRouter

data_import_router = APIRouter()


@data_import_router.put("/gpx")
async def import_gpx():
    pass
