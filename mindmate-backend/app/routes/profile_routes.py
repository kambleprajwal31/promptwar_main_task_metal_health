from fastapi import APIRouter
from app.models.schemas import Profile

router = APIRouter(prefix="/profile", tags=["profile"])

profiles = {}


@router.post("")
async def create_or_update_profile(profile: Profile):
    profiles[profile.name] = profile.model_dump()
    return {"status": "success", "profile": profiles[profile.name]}


@router.get("/{name}")
async def get_profile(name: str):
    return profiles.get(name, {"status": "not_found"})
