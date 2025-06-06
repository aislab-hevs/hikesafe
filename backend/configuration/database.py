import urllib.parse
from typing import Annotated

from fastapi import Depends
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, DeclarativeBase, Session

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
    @classmethod
    def from_dict(cls, data_dict: dict, exclude: list = None, **kwargs):
        return cls().update_from_dict(data_dict, exclude=exclude, **kwargs)

    def update(self, **kwargs):
        for key, value in kwargs.items():
            if hasattr(self, key):
                setattr(self, key, value)

        return self

    def update_from_dict(self, data_dict: dict, exclude: list = None, **kwargs):
        if exclude is None:
            exclude = []

        for key, value in data_dict.items():
            if hasattr(self, key) and not isinstance(value, (list, dict)) and key not in exclude:
                setattr(self, key, value)

        return self.update(**kwargs)


# Can be used as a dependency on endpoints to get a db session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


DbDependency = Annotated[Session, Depends(get_db)]
