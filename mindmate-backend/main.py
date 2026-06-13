from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import (
    profile_routes,
    journal_routes,
    mood_routes,
    chat_routes,
    dashboard_routes
)

app = FastAPI(title="MindMate - Exam Wellness Tracker API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
async def health_check():
    return {"status": "ok", "app": "MindMate Backend"}


app.include_router(profile_routes.router)
app.include_router(journal_routes.router)
app.include_router(mood_routes.router)
app.include_router(chat_routes.router)
app.include_router(dashboard_routes.router)
