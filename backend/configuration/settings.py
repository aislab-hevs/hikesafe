from pydantic_settings import BaseSettings, SettingsConfigDict


# Settings from the ENV file
class Settings(BaseSettings):
    POSTGIS_URL: str
    POSTGIS_DATABASE: str
    POSTGIS_USER: str
    POSTGIS_PASSWORD: str

    KEYCLOAK_HOST: str
    KEYCLOAK_REALM: str
    KEYCLOAK_CLIENT: str
    KEYCLOAK_CLIENT_SECRET: str
    KEYCLOAK_ADMIN_USER: str

    model_config = SettingsConfigDict(env_file='.env', extra='ignore')


settings = Settings()
