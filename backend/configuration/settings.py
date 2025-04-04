from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    POSTGIS_URL: str
    POSTGIS_DATABASE: str
    POSTGIS_USER: str
    POSTGIS_PASSWORD: str

    KEYCLOAK_HOST: str
    KEYCLOAK_REALM: str
    KEYCLOAK_CLIENT: str
    KEYCLOAK_CLIENT_SECRET: str


settings = Settings()
