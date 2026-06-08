from pydantic_settings import BaseSettings
from functools import lru_cache


class Settings(BaseSettings):
    # API
    api_title: str = "Sentinel API"
    api_version: str = "0.1.0"
    debug: bool = True

    # Database
    database_url: str = "postgresql://sentinel:sentinel@localhost:5432/sentinel"

    # Supabase
    supabase_url: str = ""
    supabase_key: str = ""

    # CORS
    allowed_origins: list[str] = ["http://localhost:3000"]

    class Config:
        env_file = ".env"
        case_sensitive = False


@lru_cache()
def get_settings():
    return Settings()
