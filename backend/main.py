from contextlib import asynccontextmanager

import uvicorn
from fastapi import FastAPI

from configuration.database import Base, engine
from configuration.keycloak import add_keycloak_middleware
from routes.users import user_router


@asynccontextmanager
async def lifespan(app_context: FastAPI):
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    yield
    engine.dispose()


app = FastAPI(lifespan=lifespan)
add_keycloak_middleware(app)

app.include_router(user_router, prefix="/users", tags=["users"])

if __name__ == '__main__':
    uvicorn.run('main:app', host='localhost', port=8000, reload=True, timeout_graceful_shutdown=1)
