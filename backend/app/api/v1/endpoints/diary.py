from fastapi import APIRouter, HTTPException, Header
from pydantic import BaseModel
from datetime import date
from app.core.supabase import supabase

router = APIRouter()


class DiaryEntryCreate(BaseModel):
    food_id: str
    amount_g: float
    meal_type: str
    logged_at: date


@router.get("/")
async def get_diary(user_id: str, date: date):
    """Дневник питания за день."""
    try:
        start = date.isoformat()
        end = f"{date.isoformat()}T23:59:59"
        result = (
            supabase.table("diary_entries")
            .select("*, foods(name_ru, calories, protein, fat, carbs)")
            .eq("user_id", user_id)
            .gte("logged_at", start)
            .lte("logged_at", end)
            .is_("deleted_at", "null")
            .execute()
        )
        return {"date": str(date), "entries": result.data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/")
async def add_entry(entry: DiaryEntryCreate, user_id: str):
    """Добавить запись в дневник."""
    try:
        result = supabase.table("diary_entries").insert({
            "user_id": user_id,
            "food_id": entry.food_id,
            "amount_g": entry.amount_g,
            "meal_type": entry.meal_type,
            "logged_at": entry.logged_at.isoformat(),
        }).execute()
        return {"status": "created", "entry": result.data[0]}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
