from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    POSTGIS_URL: str
    POSTGIS_DATABASE: str
    POSTGIS_USER: str
    POSTGIS_PASSWORD: str


settings = Settings()
