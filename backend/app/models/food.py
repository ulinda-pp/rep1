from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class Food(BaseModel):
    id: str
    name_ru: str
    name_uk: Optional[str] = None
    calories: float        # на 100г
    protein: float
    fat: float
    carbs: float
    barcode: Optional[str] = None
    source: str = "custom"
    created_at: Optional[datetime] = None


class FoodSearchResult(BaseModel):
    food: Food
    score: float           # релевантность 0–1
