import urllib.parse

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, DeclarativeBase

from configuration.settings import settings

# Get database settings from the settings object
USERNAME = settings.POSTGIS_USER
PASSWORD = urllib.parse.quote_plus(settings.POSTGIS_PASSWORD)
URL = settings.POSTGIS_URL
DB_NAME = settings.POSTGIS_DATABASE

POSTGIS_DATABASE_URL = f"postgresql+psycopg2://{USERNAME}:{PASSWORD}@{URL}/{DB_NAME}"

engine = create_engine(POSTGIS_DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


class Base(DeclarativeBase):
    pass


# Can be used as a dependency on endpoints to get a db session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
