from fastapi import APIRouter, Query, HTTPException
from app.core.supabase import supabase

router = APIRouter()


@router.get("/search")
async def search_foods(q: str = Query(..., min_length=1)):
    """Поиск продуктов по названию."""
    try:
        result = (
            supabase.table("foods")
            .select("id, name_ru, calories, protein, fat, carbs")
            .ilike("name_ru", f"%{q}%")
            .limit(20)
            .execute()
        )
        return {"query": q, "results": result.data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/{food_id}")
async def get_food(food_id: str):
    """Получить продукт по ID."""
    try:
        result = supabase.table("foods").select("*").eq("id", food_id).single().execute()
        if not result.data:
            raise HTTPException(status_code=404, detail="Продукт не найден")
        return result.data
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
