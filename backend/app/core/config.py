from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    SECRET_KEY: str = "your-secret-key-change-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    AI_API_KEY: str = "your-ai-api-key"
    AI_MODEL: str = "gpt-3.5-turbo"
    
    class Config:
        env_file = ".env"


settings = Settings()
