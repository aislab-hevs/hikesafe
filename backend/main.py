from contextlib import asynccontextmanager

import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from configuration.database import Base, engine
from configuration.keycloak import add_keycloak_middleware
from import_data import import_data
from routes.data_import import data_import_router
from routes.mission import mission_router
from routes.pod import pod_router
from routes.route import route_router
from routes.user import user_router


@asynccontextmanager
async def lifespan(app_context: FastAPI):
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    import_data()
    yield
    engine.dispose()


app = FastAPI(lifespan=lifespan)
add_keycloak_middleware(app)
app.add_middleware(
    CORSMiddleware,
    allow_origins=['*'],
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*']
)

app.include_router(route_router, prefix='/routes', tags=['routes'])
app.include_router(user_router, prefix="/users", tags=["users"])
app.include_router(data_import_router, prefix="/import", tags=["import"])
app.include_router(pod_router, prefix="/pod", tags=["pod"])
app.include_router(mission_router, prefix="/missions", tags=["missions"])

if __name__ == '__main__':
    uvicorn.run('main:app', host='localhost', port=8000, reload=True, timeout_graceful_shutdown=1)
