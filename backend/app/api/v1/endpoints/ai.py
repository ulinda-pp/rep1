from fastapi import APIRouter, UploadFile, File, HTTPException
from app.services.ai_service import analyze_food_photo, transcribe_voice

router = APIRouter()


@router.post("/analyze-photo")
async def analyze_photo(file: UploadFile = File(...)):
    """Анализ фото блюда через GPT-4o Vision."""
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Нужно изображение")
    try:
        image_bytes = await file.read()
        result = await analyze_food_photo(image_bytes)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/analyze-voice")
async def analyze_voice(file: UploadFile = File(...)):
    """Распознавание голосового ввода через Whisper."""
    try:
        audio_bytes = await file.read()
        text = await transcribe_voice(audio_bytes)
        return {"text": text}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
