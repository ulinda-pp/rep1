from fastapi import APIRouter
from app.api.v1.endpoints import foods, diary, ai

router = APIRouter()
router.include_router(foods.router, prefix="/foods", tags=["foods"])
router.include_router(diary.router, prefix="/diary", tags=["diary"])
router.include_router(ai.router, prefix="/ai", tags=["ai"])
