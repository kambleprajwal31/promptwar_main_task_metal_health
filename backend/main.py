from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.database import engine, Base
from app.api import auth, journal, mood, ai

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Mental Wellness Tracker API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(journal.router)
app.include_router(mood.router)
app.include_router(ai.router)


@app.get("/")
def read_root():
    return {"message": "Welcome to Mental Wellness Tracker API"}


@app.get("/health")
def health_check():
    return {"status": "healthy"}
